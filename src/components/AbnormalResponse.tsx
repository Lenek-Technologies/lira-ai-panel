/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Loader2, RefreshCcwDot } from 'lucide-react'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
import { abnormalThreshold } from './AiThresholdConfig'



export default function AbnormalResponse({data, loader, getPredictions}) {
    let abnormality
    if((data !== "") && (data !== "NA")) {
        if(parseFloat(data) > abnormalThreshold) {
            abnormality = "true"
        } else if (parseFloat(data) <= abnormalThreshold) {
            abnormality = "false"
        }
    } else if (data === "NA") {
        abnormality = "NA"
    }
  return (
    <>  
        {(abnormality  !== "") && (abnormality) ? abnormality === "true" ?
            <div className='mt-[0.5vh] text-xs' style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
                {/* <>
                    Scan Classified as
                </> */}
                <Badge className='mt-[0.5vh]' variant="destructive">Abnormal</Badge>
            </div>
             : 
            abnormality === "false" ? 

            <div className='mt-[0.5vh] text-xs' style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
                {/* <>
                    Scan Classified as
                </> */}
                <Badge className='mt-[0.5vh] bg-[#9DC858] text-white' variant="outline">Normal</Badge>
            </div>
            :
            <div className='mt-[0.5vh] text-xs' style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
                {/* <>
                    Classification
                </> */}
                <Badge variant="outline" className='mt-[0.5vh]' >
                    <div style={{display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'center'}}>
                        {
                            loader.abnormalLoader === true ? 
                            <>
                                <Loader2 className='animate-spin mr-[0.5vw]'/>
                            </> : <>
                                Not Analysed
                            </>
                        }
                        
                        <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>
                                <Button onClick={getPredictions} disabled={loader.abnormalLoader} className='p-1 ml-[0.2vw] h-[3vh]' variant="ghost">
                                    <RefreshCcwDot className='h-4 w-4' strokeWidth={2} />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                            <p>Get classification for this scan</p>
                            </TooltipContent>
                        </Tooltip>
                        </TooltipProvider>
                    </div>
                </Badge>
            </div>
            : null
        }
        {/* { (abnormality) && (abnormality === true) ? 
         <Badge variant="destructive">Abnormal</Badge> : 
         <Badge variant="outline">Normal</Badge>}  */}
    </>
  )
}
