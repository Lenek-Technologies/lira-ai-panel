/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ActivitySquare, Loader2, RefreshCcwDot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { consolidationThreshold } from "./AiThresholdConfig"
import { useState } from "react"

export default function ConsolidationResponseComp({
  data,
  setModalOpen,
  setOverlayUrl,
}) {
  const [loading, setLoading] = useState(false)

  let consolidationPresence = ""
  if (data.consolidation !== "" && data.consolidation !== "NA") {
    consolidationPresence =
      parseFloat(data.consolidation) > consolidationThreshold ? "yes" : "no"
  } else if (data.consolidation === "NA") {
    consolidationPresence = "NA"
  }

  const getHeatmap = async () => {
    try {
      setLoading(true)
      // dummy fetch simulation
      setTimeout(() => {
        setOverlayUrl("/dummy-heatmap-link.jpg")
        setModalOpen(true)
        setLoading(false)
      }, 1000)
    } catch (err) {
      console.error(err)
      setLoading(false)
    }
  }

  return (
    <div className="border rounded h-[6vh] px-5 py-1 bg-secondary" style={{ width: "100%" }}>
      <div className="text-[0.8vw] h-[2.3vh] flex items-center justify-between">
        <span>Consolidation</span>
      </div>

      <div className="text-bolder text-xs mt-[0vh]" style={{ width: "100%" }}>
        {consolidationPresence === "yes" && (
          <div className="flex items-center justify-between text-[#E65A4A]">
            <span>Present</span>
            {data.heatmap && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <ActivitySquare
                      onClick={getHeatmap}
                      strokeWidth={1}
                      className="w-4 h-4 cursor-pointer"
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Show heatmap</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        )}

        {consolidationPresence === "no" && (
          <div className="flex items-center justify-between text-[#9DC858]">
            <span>Not Present</span>
          </div>
        )}

        {consolidationPresence === "NA" && (
          <div className="flex items-center justify-between">
            {loading ? (
              <Loader2 className="animate-spin mr-[0.5vw] w-3.5 h-3.5" />
            ) : (
              <span className="text-[#c4b359]">NA</span>
            )}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    onClick={getHeatmap}
                    disabled={loading}
                    className="p-0.5 h-[3vh]"
                    variant="ghost"
                  >
                    <RefreshCcwDot
                      strokeWidth={1}
                      className="w-3.5 h-3.5"
                    />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Recheck</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )}
      </div>
    </div>
  )
}
