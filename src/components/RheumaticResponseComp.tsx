/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ActivitySquare, InfoIcon, Loader2, RefreshCcwDot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { rheumaticThrehold } from "./AiThresholdConfig";
import { makeRequest } from "@/utils/axiosInterceptor";

export default function RheumaticResponseComp({
  data,
  setModalOpen,
  setOverlayUrl,
  loader,
  setLoader,
}) {
  let rheumaticPresence;
  if (data.rheumatic !== "" && data.rheumatic !== "NA") {
    if (parseFloat(data.rheumatic) > rheumaticThrehold) {
      rheumaticPresence = "yes";
    } else if (parseFloat(data.rheumatic) <= rheumaticThrehold) {
      rheumaticPresence = "no";
    }
  } else if (data.rheumatic === "NA") {
    rheumaticPresence = "NA";
  }

  const getHeatmap = async () => {
    try {
      const res = await fetch(`/predict/getHeatmap/${data.heatmap}`);
      if (!res.ok) throw new Error("Failed to fetch heatmap");
      const result = await res.json();
      setOverlayUrl(result.link);
      setModalOpen(true);
    } catch (err) {
      console.error("Heatmap fetch failed:", err);
    }
  };

  return (
    <div
      className="border rounded h-[6vh] px-5 py-0.5 bg-secondary "
      style={{ width: "100%" }}
    >
      <div
        className="text-[0.8vw] h-[2.3vh]"
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "left",
          alignItems: "center",
        }}
      >
        <>Rheumatic</>
        {/* <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger>
                        <InfoIcon className='h-4 w-4' strokeWidth={2} />
                    </TooltipTrigger>
                    <TooltipContent>
                    <p>Predicted presence of rheumatic</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider> */}
      </div>
      <div className="text-bolder text-xs mt-[0vh] " style={{ width: "100%" }}>
        {rheumaticPresence !== "" ? (
          rheumaticPresence === "yes" ? (
            <div
              style={{
                width: "100",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div className="text-[#E65A4A]">Present</div>
              {data.heatmap !== "" ? (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <ActivitySquare
                        onClick={getHeatmap}
                        strokeWidth={1}
                        className="w-4 h-4"
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Model generate heatmap</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ) : null}
            </div>
          ) : rheumaticPresence === "no" ? (
            <div
              style={{
                width: "100",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                color: "#9DC858",
              }}
            >
              <>Not Present</>
            </div>
          ) : (
            <div
              style={{
                width: "100",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {loader.rheumaticLoader === true ? (
                <>
                  <Loader2 className="animate-spin mr-[0.5vw] w-3.5 h-3.5" />
                </>
              ) : (
                <div style={{ color: "#c4b359" }} className="mb-[0.3vh]">
                  NA
                </div>
              )}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Button
                      disabled={loader.rheumaticLoader}
                      className="p-0.25  h-[2vh]"
                      variant="ghost"
                    >
                      <RefreshCcwDot strokeWidth={1} className="w-3.5 h-3.5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Get rheumatic predictions</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          )
        ) : (
          <div
            style={{
              width: "100",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {loader.rheumaticLoader === true ? (
              <>
                <Loader2 className="animate-spin mr-[0.5vw] w-3.5 h-3.5" />
              </>
            ) : (
              <>NA</>
            )}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    disabled={loader.rheumaticLoader}
                    className="p-0.25 h-[2vh]"
                    variant="ghost"
                  >
                    <RefreshCcwDot strokeWidth={1} className="w-3.5 h-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Get rheumatic predictions</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )}
      </div>
    </div>
  );
}
