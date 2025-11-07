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
import { cardiomegalyThreshold } from "./AiThresholdConfig"

export default function CardiomegalyResponseComp({
  data,
  setModalOpen,
  setOverlayUrl,
  loader,
  setLoader,
}) {
  let cardiomegalyPresence

  if ((data.cardiomegaly !== "") && (data.cardiomegaly !== "NA")) {
    cardiomegalyPresence =
      parseFloat(data.cardiomegaly) > cardiomegalyThreshold ? "yes" : "no"
  } else if (data.cardiomegaly === "NA") {
    cardiomegalyPresence = "NA"
  }

  // ✅ Dummy heatmap loader (simulates async fetch)
  const getHeatmap = async () => {
    setLoader((prev) => ({ ...prev, cardiomegalyLoader: true }))
    await new Promise((r) => setTimeout(r, 1000))
    setOverlayUrl(
      data.heatmap ||
        "https://dummyimage.com/512x512/7e22ce/ffffff&text=Cardiomegaly+Heatmap"
    )
    setModalOpen(true)
    setLoader((prev) => ({ ...prev, cardiomegalyLoader: false }))
  }

  return (
    <div className="border rounded h-[6vh] px-5 py-0.5 bg-secondary" style={{ width: "100%" }}>
      <div className="text-[0.8vw] h-[2.3vh] flex flex-row justify-left items-center">
        Cardiomegaly
      </div>

      <div className="text-bolder text-xs mt-[0vh]" style={{ width: "100%" }}>
        {cardiomegalyPresence === "yes" && (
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

        {cardiomegalyPresence === "no" && (
          <div className="flex flex-row items-center justify-between text-[#9DC858]">
            Not Present
          </div>
        )}

        {(!cardiomegalyPresence || cardiomegalyPresence === "NA") && (
          <div className="flex flex-row items-center justify-between">
            {loader.cardiomegalyLoader ? (
              <Loader2 className="animate-spin mr-[0.5vw] w-3.5 h-3.5" />
            ) : (
              <div style={{ color: "#c4b359" }}>NA</div>
            )}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    disabled={loader.cardiomegalyLoader}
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
