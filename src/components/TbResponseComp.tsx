/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
import { InfoIcon, Loader2, RefreshCcwDot } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"

export default function TbResponseComp({data, loader, setLoader}) {
  return (
    <div className="border rounded h-[6.5vh] px-5 py-1 bg-secondary "  style={{width:'100%'}}>
        <div className='text-[0.8vw] h-[2.3vh]' style={{display:'flex', flexDirection:'row', justifyContent:'left', alignItems:'center'}}>
            <>
                Tuberculosis Score
            </>
            {/* <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger>
                        <InfoIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    </TooltipTrigger>
                    <TooltipContent>
                    <p>Predicted tuberculosis score</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider> */}
       </div>
       <div className="text-bolder text-xs text-base mt-[0.2vh]" style={{width:'100%'}} >
            {
                data !== "" ? 
                <div style={{display:'flex', flexDirection:'row', width:'100%', alignItems:'center'}}>
                    <div style={{width:'30%'}}>
                        {Math.round(parseFloat(data) * 100)}%
                    </div>
                    <div style={{width:'60%'}}>
                        <Progress value={Math.round(parseFloat(data) * 100)}  />
                    </div>
                </div> :
                <div style={{display:'flex', flexDirection:'row', width:'100%', alignItems:'center', justifyContent:'space-between'}}>
                    {
                        loader.tbLoader === true ? 
                        <>
                            <Loader2 className='animate-spin mr-[0.5vw] w-3.5 h-3.5'/>
                        </> :
                        <div style={{color: "#c4b359"}} className="mb-[0.3vh]">
                            NA
                        </div>
                    }
                    <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger>
                            <Button disabled={loader.tbLoader} variant="ghost" className="p-0.5 h-[3vh]">
                                <RefreshCcwDot strokeWidth={1} className="w-3.5 h-3.5"/>
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                        <p>Get Tuberculosis score</p>
                        </TooltipContent>
                    </Tooltip>
                    </TooltipProvider>
                </div>
            }
       </div>
    </div>
  )
}
