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
import { atelectasisThreshold } from "./AiThresholdConfig"

export default function AtelectasisResponseComp({
  data,
  setModalOpen,
  setOverlayUrl,
  loader,
  setLoader,
}) {
  let atelectasisPresence

  if (data.atelectasis !== "" && data.atelectasis !== "NA") {
    atelectasisPresence =
      parseFloat(data.atelectasis) > atelectasisThreshold ? "yes" : "no"
  } else if (data.atelectasis === "NA") {
    atelectasisPresence = "NA"
  }

  // ✅ Simulated async heatmap fetch (no API calls)
  const getHeatmap = async () => {
    setLoader((prev) => ({ ...prev, atelectasisLoader: true }))
    await new Promise((r) => setTimeout(r, 1000))
    setOverlayUrl(
      data.heatmap ||
        "https://dummyimage.com/512x512/9333ea/ffffff&text=Atelectasis+Heatmap"
    )
    setModalOpen(true)
    setLoader((prev) => ({ ...prev, atelectasisLoader: false }))
  }

  return (
    <div className="border rounded h-[6vh] px-5 py-0.5 bg-secondary" style={{ width: "100%" }}>
      <div className="text-[0.8vw] h-[2.3vh] flex flex-row justify-left items-center">
        Atelectasis
      </div>

      <div className="text-bolder text-xs mt-[0vh]" style={{ width: "100%" }}>
        {atelectasisPresence === "yes" && (
          <div className="flex flex-row items-center justify-between">
            <div className="text-[#E65A4A]">Present</div>
            {data.heatmap !== "" && (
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
                    <p>Show dummy heatmap</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        )}

        {atelectasisPresence === "no" && (
          <div className="flex flex-row items-center justify-between text-[#9DC858]">
            Not Present
          </div>
        )}

        {(!atelectasisPresence || atelectasisPresence === "NA") && (
          <div className="flex flex-row items-center justify-between">
            {loader.atelectasisLoader ? (
              <Loader2 className="animate-spin mr-[0.5vw] w-3.5 h-3.5" />
            ) : (
              <div style={{ color: "#c4b359" }}>NA</div>
            )}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    disabled={loader.atelectasisLoader}
                    onClick={() => console.log("Dummy refresh clicked")}
                    className="p-0.5 h-[3vh]"
                    variant="ghost"
                  >
                    <RefreshCcwDot strokeWidth={1} className="w-3.5 h-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Refresh dummy data</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )}
      </div>
    </div>
  )
}
