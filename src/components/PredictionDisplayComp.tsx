/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
import AgeResponseComp from "./AgeResponseComp"
import GenderResponseComp from "./GenderResponseComp"
import TbResponseComp from "./TbResponseComp"
// import RheumaticResponseComp from "./RheumaticResponseComp"
import ConsolidationResponseComp from "./ConsolidationResponseComp"
import EffusionResponse from "./EffusionResponse"
import PneumothoraxResponseComp from "./PneumothoraxResponseComp"
import CardiomegalyResponseComp from "./CardiomegalyResponseComp"
import { useState } from "react"
import HeatmapModal from "./HeatmapModal"
import EdemaResponse from "./EdemaResponse"
import AtelectasisResponse from "./AtelectasisResponse"

export default function PredictionDisplayComp({dataObj, loader, setLoader}) {

    const [overlayUrl, setOverlayUrl] = useState('')
    const [modalOpen, setModalOpen] = useState(false)

    console.log(dataObj)

  return (
    <div className="w-[17vw] h-[75vh] overflow-y-auto scrollbar-hide">
        <Accordion 
            value={[
                "item-0",
                "item-1",
                "item-2",
                "item-3",
                "item-4",
                "item-5"
			]}  
            type="multiple"  
            className="w-full w-[100%]"
        >
           
            <AccordionItem value="item-2">
                <AccordionTrigger className="text-xs">Diseases</AccordionTrigger>
                <AccordionContent>
                    <div style={{display:'flex', flexDirection:'column', width:'100%'}}>
                        <div>
                            <TbResponseComp 
                                data={(dataObj.tbScore) && (dataObj.tbScore !== "") ? dataObj.tbScore : ""}
                                loader={loader} 
                                setLoader={setLoader}
                            />
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
                <AccordionTrigger className="text-xs">Lungs</AccordionTrigger>
                <AccordionContent>
                <div style={{display:'flex', flexDirection:'column', width:'100%'}}>
                    <div>
                        {
                            dataObj.consolidation !== "NAA" ?
                            <ConsolidationResponseComp 
                                data={{
                                    consolidation: (dataObj.consolidation) && (dataObj.consolidation !== "") ? dataObj.consolidation : "",
                                    heatmap: (dataObj.consolidationHeatMap) && (dataObj.consolidationHeatMap !== "") ? dataObj.consolidationHeatMap : ""
                                }}
                                setModalOpen={setModalOpen}
                                setOverlayUrl={setOverlayUrl}
                                loader={loader} 
                                setLoader={setLoader}
                            />
                            :
                            null
                        }
                        
                    </div>
                    <div className="mt-[0.5vh]">
                        {
                            dataObj.edema !== "NAA" ?
                            <EdemaResponse 
                            data={{
                                edema: (dataObj.edema) && (dataObj.edema !== "") ? dataObj.edema : "",
                                heatmap: (dataObj.edemaHeatMap) && (dataObj.edemaHeatMap !== "") ? dataObj.edemaHeatMap : ""
                            }}
                            setModalOpen={setModalOpen}
                            setOverlayUrl={setOverlayUrl}
                            loader={loader} 
                            setLoader={setLoader}
                        />
                            :
                            null
                        }
                        
                    </div>
                    <div className="mt-[0.5vh]">
                        {
                            dataObj.atelectasis !== "NAA" ?
                            <AtelectasisResponse 
                            data={{
                                atelectasis: (dataObj.atelectasis) && (dataObj.atelectasis !== "") ? dataObj.atelectasis : "",
                                heatmap: (dataObj.atelectasisHeatMap) && (dataObj.atelectasisHeatMap !== "") ? dataObj.atelectasisHeatMap : ""
                            }}
                            setModalOpen={setModalOpen}
                            setOverlayUrl={setOverlayUrl}
                            loader={loader} 
                            setLoader={setLoader}
                        />
                            :
                            null
                        }
                        
                    </div>
                </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
                <AccordionTrigger className="text-xs">Pleura</AccordionTrigger>
                <AccordionContent>
                <div style={{display:'flex', flexDirection:'column', width:'100%'}}>
                    <div>

                        {
                            dataObj.effusion !== "NAA" ?
                            <EffusionResponse 
                            data={{
                                effusion: (dataObj.effusion) && (dataObj.effusion !== "") ? dataObj.effusion : "",
                                heatmap: (dataObj.effusionHeatMap) && (dataObj.effusionHeatMap !== "") ? dataObj.effusionHeatMap : ""
                            }}
                            setModalOpen={setModalOpen}
                            setOverlayUrl={setOverlayUrl}
                            loader={loader} 
                            setLoader={setLoader}
                        />
                            :
                            null
                        }

                    </div>
                    <div className="mt-[0.5vh]">
                        {
                            dataObj.pneumothorax !== "NAA" ?
                            <PneumothoraxResponseComp 
                            data={{
                                pneumothorax: (dataObj.pneumothorax) && (dataObj.pneumothorax !== "") ? dataObj.pneumothorax : "",
                                heatmap: (dataObj.pneumothoraxHeatMap) && (dataObj.pneumothoraxHeatMap !== "") ? dataObj.pneumothoraxHeatMap : ""
                            }}
                            setModalOpen={setModalOpen}
                            setOverlayUrl={setOverlayUrl}
                            loader={loader} 
                            setLoader={setLoader}
                        />
                            :
                            null
                        }
                    </div>
                </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
                <AccordionTrigger className="text-xs">Heart</AccordionTrigger>
                <AccordionContent>
                <div style={{display:'flex', flexDirection:'column', width:'100%'}}>
                    <div>
                        {
                            dataObj.cardiomegaly !== "NAA" ?
                            <CardiomegalyResponseComp 
                            data={{
                                cardiomegaly: (dataObj.cardiomegaly) && (dataObj.cardiomegaly !== "") ? dataObj.cardiomegaly : "",
                                heatmap: (dataObj.cardiomegalyHeatMap) && (dataObj.cardiomegalyHeatMap !== "") ? dataObj.cardiomegalyHeatMap : ""
                            }}
                            setModalOpen={setModalOpen}
                            setOverlayUrl={setOverlayUrl}
                            loader={loader} 
                            setLoader={setLoader}
                        />
                            :
                            null
                        }
                    </div>
                </div>
                </AccordionContent>
            </AccordionItem>
            {/* <AccordionItem value="item-1">
                <AccordionTrigger className="text-xs">Patient Demographics</AccordionTrigger>
                <AccordionContent>
                    <div style={{display:'flex', flexDirection:'row', width:'100%', justifyContent:'space-between'}}>
                        <div style={{width:'49%'}}>
                            <AgeResponseComp 
                                data={(dataObj.predictedAge) && (dataObj.predictedAge !== "") ? dataObj.predictedAge : ""} 
                                loader={loader} 
                                setLoader={setLoader}
                            />
                        </div>
                        <div style={{width:'49%'}}>
                            <GenderResponseComp 
                                data={(dataObj.predictedGender) && (dataObj.predictedGender !== "") ? dataObj.predictedGender : ""}
                                loader={loader} 
                                setLoader={setLoader}
                            />
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem> */}
        </Accordion>
        <HeatmapModal overlayUrl={overlayUrl} modalOpen={modalOpen} setModalOpen={setModalOpen} />
    </div>
  )
}
