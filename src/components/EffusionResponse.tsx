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
import { effusionThreshold } from "./AiThresholdConfig"

export default function EffusionResponse({ data, setModalOpen, setOverlayUrl, loader, setLoader }) {
  let effusionPresence
  if ((data.effusion !== "") && (data.effusion !== "NA")) {
    effusionPresence = parseFloat(data.effusion) > effusionThreshold ? "yes" : "no"
  } else if (data.effusion === "NA") {
    effusionPresence = "NA"
  }

  // ✅ dummy heatmap loader (no API)
  const getHeatmap = async () => {
    setLoader(prev => ({ ...prev, effusionLoader: true }))
    await new Promise(r => setTimeout(r, 1000)) // simulate delay
    setOverlayUrl(data.heatmap || "https://dummyimage.com/512x512/223/fff&text=Effusion+Heatmap")
    setModalOpen(true)
    setLoader(prev => ({ ...prev, effusionLoader: false }))
  }

  return (
    <div className="border rounded h-[6vh] px-5 py-0.5 bg-secondary" style={{ width: "100%" }}>
      <div className="text-[0.8vw] h-[2.3vh] flex flex-row justify-left items-center">
        Pleural Effusion
      </div>

      <div className="text-bolder text-xs mt-[0vh]" style={{ width: "100%" }}>
        {effusionPresence === "yes" && (
          <div className="flex flex-row items-center justify-between">
            <div className="text-[#E65A4A]">Present</div>
            {data.heatmap !== "" && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <ActivitySquare onClick={getHeatmap} strokeWidth={1} className="w-4 h-4 cursor-pointer" />
                  </TooltipTrigger>
                  <TooltipContent><p>Show dummy heatmap</p></TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        )}

        {effusionPresence === "no" && (
          <div className="flex flex-row items-center justify-between text-[#9DC858]">
            Not Present
          </div>
        )}

        {(!effusionPresence || effusionPresence === "NA") && (
          <div className="flex flex-row items-center justify-between">
            {loader.effusionLoader ? (
              <Loader2 className="animate-spin mr-[0.5vw] w-3.5 h-3.5" />
            ) : (
              <div style={{ color: "#c4b359" }}>NA</div>
            )}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    disabled={loader.effusionLoader}
                    onClick={() => console.log("Dummy refresh clicked")}
                    className="p-0.5 h-[3vh]"
                    variant="ghost"
                  >
                    <RefreshCcwDot strokeWidth={1} className="w-3.5 h-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent><p>Refresh dummy data</p></TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )}
      </div>
    </div>
  )
}
