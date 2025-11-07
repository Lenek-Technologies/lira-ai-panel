/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

export default function HeatmapModal({ modalOpen, setModalOpen, overlayUrl }) {
	return (
		<Dialog
			open={modalOpen}
			onOpenChange={(change) => setModalOpen(change)}
		>
			<DialogContent className="sm:max-w-[65vw] h-[90vh]">
				<DialogHeader>
					<DialogTitle>Heatmap</DialogTitle>
					<DialogDescription>
						Model generated heatmap.
					</DialogDescription>
				</DialogHeader>
				<div
					className="w-[100%] h-[70vh]"
					style={{
						display: "flex",
						justifyItems: "center",
						justifyContent: "center",
					}}
				>
					<img
						src={overlayUrl}
						alt="Preview unavailable — the presigned URL for this sample data has expired. In live API data, URLs will remain valid."
						className="rounded-md object-cover"
					/>
				</div>
			</DialogContent>
		</Dialog>
	);
}
