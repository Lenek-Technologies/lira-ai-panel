/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { CloudDownload } from 'lucide-react'
import AbnormalResponse from './AbnormalResponse'
import PredictionDisplayComp from './PredictionDisplayComp'
import FeedbackModal from './FeedbackModal'
import { formatPredictions } from '../utils/formatPredictions'

// 🔥 Add this mapper here — converts API structure → UI structure
function normalizePredictionData(raw) {
  if (!raw) return {}

  // if it's already flattened, skip
  if (raw.abnormal || raw.consolidation) return raw

  const flat = {}

  // predictions
  raw.predictions?.forEach(p => {
    flat[p.label] = p.value
  })

  // heatmaps
  raw.heatmaps?.forEach(h => {
    const key = h.label.replace('_heatmap_url', 'HeatMap')
    flat[key] = h.value
  })

  // some aliases
  flat.tbScore = flat.tb_score
  flat.bodyPart = raw.bodyPart || 'CHEST'

  return flat
}

interface AsyncAiCompProps {
  predictionData: any[]
  activeKey: string
  onRunPrediction?: (studyId: string) => Promise<any>
  onGenerateReport?: (studyId: string) => Promise<string>
  onFeedback?: (data: any) => void
}

export default function AsyncAiComp({
  predictionData,
  activeKey,
  onRunPrediction,
  onGenerateReport,
  onFeedback
}: AsyncAiCompProps) {
  const [loader, setLoader] = useState({
    predictLoader: false,
    abnormalLoader: false,
    tbLoader: false,
    consolidationLoader: false,
    cardiomegalyLoader: false,
    effusionLoader: false,
    pneumothoraxLoader: false,
    rheumaticLoader: false,
    edemaLoader: false,
    atelectasisLoader: false
  })

  const [openFeedback, setOpenFeedback] = useState(false)
  const [localData, setLocalData] = useState<any>({})

  useEffect(() => {
    const selected = predictionData.find(({ Key }) => Key === activeKey)
    if (selected) {
      const normalized = normalizePredictionData(selected)
      setLocalData(normalized)
    }
  }, [predictionData, activeKey])

  const getPredictions = async () => {
    if (!onRunPrediction) return

    setLoader(prev => ({ ...prev, predictLoader: true }))
    try {
      const res = await onRunPrediction(activeKey)
      const formatted = formatPredictions(res)
      const normalized = normalizePredictionData(formatted.predictions)
      setLocalData(normalized)
    } catch (err) {
      console.error('Prediction fetch failed', err)
    } finally {
      setLoader(prev => ({ ...prev, predictLoader: false }))
    }
  }

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      className='h-[89vh]'
    >
      <span className='text-sm font-semibold'>AI Assistance</span>

      <div className='mt-[1vh] flex flex-col justify-between'>
        {localData?.bodyPart !== undefined ? (
          localData.bodyPart === 'CHEST' || localData.bodyPart === 'THORAX' ? null : (
            <span className='text-xs text-destructive'>Chest X-ray not detected</span>
          )
        ) : null}
      </div>

      <div className='mt-[0.3vh] h-[5vh]'>
        <AbnormalResponse
          data={localData?.abnormal ?? 'NA'}
          loader={loader}
          setLoader={setLoader}
          getPredictions={getPredictions}
        />
      </div>

      <Separator className='mt-[1vh]' />

      <div className='mt-2'>
        {/* ✅ dataObj now always flattened & ready */}
        <PredictionDisplayComp dataObj={localData} loader={loader} setLoader={setLoader} />
      </div>

      <FeedbackModal openFeedback={openFeedback} setOpenFeedback={setOpenFeedback} />
    </div>
  )
}
