/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function FeedbackModal({
	openFeedback,
	setOpenFeedback
}) {
	return (
		<Sheet open={openFeedback}  onOpenChange={(change) => setOpenFeedback(change)}>
			{/* <SheetTrigger asChild>
				<Button variant="outline">Open</Button>
			</SheetTrigger> */}
			<SheetContent>
				<SheetHeader>
				<SheetTitle>Scan Feedback</SheetTitle>
				<SheetDescription>
					Prease provide your feedback on the selected scan.
				</SheetDescription>
				</SheetHeader>
				<div style={{overflowY: 'scroll'}} className="border rounded h-[76vh] mt-[1vh] p-2">
					<div style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
						<div className="text-sm" 
							style={{display:'flex', flexDirection:'row', width:'100%', alignItems:'center', justifyContent:'space-between'}}
						>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Is the selected scan Abnormal ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Tuberculosis ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
						</div>



						<div className="text-sm mt-[2vh]" 
							style={{display:'flex', flexDirection:'row', width:'100%', alignItems:'center', justifyContent:'space-between'}}
						>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan have valvular heart disease ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Consolidation ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
						</div>

						<div className="text-sm mt-[2vh]" 
							style={{display:'flex', flexDirection:'row', width:'100%', alignItems:'center', justifyContent:'space-between'}}
						>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Pneumothorax ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Pleural Effusion ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
						</div>


						<div className="text-sm mt-[2vh]" 
							style={{display:'flex', flexDirection:'row', width:'100%', alignItems:'center', justifyContent:'space-between'}}
						>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Cardiomegaly ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Cavitation ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
						</div>


						<div className="text-sm mt-[2vh]" 
							style={{display:'flex', flexDirection:'row', width:'100%', alignItems:'center', justifyContent:'space-between'}}
						>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has calcification ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Fibrosis ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
						</div>


						<div className="text-sm mt-[2vh]" 
							style={{display:'flex', flexDirection:'row', width:'100%', alignItems:'center', justifyContent:'space-between'}}
						>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Nodule ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has ILD ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
						</div>


						<div className="text-sm mt-[2vh]" 
							style={{display:'flex', flexDirection:'row', width:'100%', alignItems:'center', justifyContent:'space-between'}}
						>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Opacity ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
							<div className="border rounded p-2 text-xs" style={{width:'48%', height:'21vh'}}>
								<>Does selected scan has Rib Fracture ? </>
								<RadioGroup className="mt-[1vh]" defaultValue="comfortable">
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="default" id="r1" />
										<Label htmlFor="r1">Not selected</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="comfortable" id="r2" />
										<Label htmlFor="r2">Yes</Label>
									</div>
									<div className="flex items-center space-x-2">
										<RadioGroupItem value="compact" id="r3" />
										<Label htmlFor="r3">No</Label>
									</div>
								</RadioGroup>
							</div>
						</div>
					</div>
				</div>
				<SheetFooter>
				<SheetClose className="mt-[2.5vh]" asChild>
					<Button type="submit">Save Feedback</Button>
				</SheetClose>
				</SheetFooter>
			</SheetContent>
   		</Sheet>
	);
}
