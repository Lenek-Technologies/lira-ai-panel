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
import { edemaThreshold } from "./AiThresholdConfig"

export default function EdemaResponseComp({
  data,
  setModalOpen,
  setOverlayUrl,
  loader,
  setLoader,
}) {
  let edemaPresence

  if ((data.edema !== "") && (data.edema !== "NA")) {
    edemaPresence =
      parseFloat(data.edema) > edemaThreshold ? "yes" : "no"
  } else if (data.edema === "NA") {
    edemaPresence = "NA"
  }

  // ✅ Simulate async heatmap fetch (no API calls)
  const getHeatmap = async () => {
    setLoader((prev) => ({ ...prev, edemaLoader: true }))
    await new Promise((r) => setTimeout(r, 1000))
    setOverlayUrl(
      data.heatmap ||
        "https://dummyimage.com/512x512/2563eb/ffffff&text=Edema+Heatmap"
    )
    setModalOpen(true)
    setLoader((prev) => ({ ...prev, edemaLoader: false }))
  }

  return (
    <div className="border rounded h-[6vh] px-5 py-0.5 bg-secondary" style={{ width: "100%" }}>
      <div className="text-[0.8vw] h-[2.3vh] flex flex-row justify-left items-center">
        Edema
      </div>

      <div className="text-bolder text-xs mt-[0vh]" style={{ width: "100%" }}>
        {edemaPresence === "yes" && (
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

        {edemaPresence === "no" && (
          <div className="flex flex-row items-center justify-between text-[#9DC858]">
            Not Present
          </div>
        )}

        {(!edemaPresence || edemaPresence === "NA") && (
          <div className="flex flex-row items-center justify-between">
            {loader.edemaLoader ? (
              <Loader2 className="animate-spin mr-[0.5vw] w-3.5 h-3.5" />
            ) : (
              <div style={{ color: "#c4b359" }}>NA</div>
            )}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    disabled={loader.edemaLoader}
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
