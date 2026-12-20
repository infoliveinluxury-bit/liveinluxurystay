"use client";

import { useState } from "react";
import {
  Plus,
  Trash2,
  GripVertical,
  Upload,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import type { TourSection } from "@/data/seedData";

interface VillaTourEditorProps {
  sections: TourSection[];
  onChange: (sections: TourSection[]) => void;
}

export default function VillaTourEditor({ sections, onChange }: VillaTourEditorProps) {
  const [urlInputs, setUrlInputs] = useState<Record<number, string>>({});
  const [uploadingSection, setUploadingSection] = useState<number | null>(null);
  const [dragState, setDragState] = useState<{ sIdx: number; iIdx: number } | null>(null);
  const [imgMeta, setImgMeta] = useState<
    Record<string, { w: number; h: number; fit: string; badgeClass: string }>
  >({});

  const detectImageFit = (src: string, e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
    if (!w || !h || imgMeta[src]) return;
    let fit = "2-Col / Half";
    let badgeClass = "bg-emerald-600/90 text-white";
    if (h > w * 1.05) {
      fit = "Tall Slot (Portrait)";
      badgeClass = "bg-violet-600/90 text-white";
    } else if (w >= h * 1.35) {
      fit = "Wide / 2-Col";
      badgeClass = "bg-blue-600/90 text-white";
    }
    setImgMeta((prev) => ({ ...prev, [src]: { w, h, fit, badgeClass } }));
  };

  const addSection = () => {
    onChange([
      ...sections,
      { title: `Room ${sections.length + 1}`, subtitle: "", images: [] },
    ]);
  };

  const updateSection = (idx: number, patch: Partial<TourSection>) => {
    onChange(sections.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  const removeSection = (idx: number) => {
    onChange(sections.filter((_, i) => i !== idx));
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    onChange(copy);
  };

  const handleFileUpload = async (sIdx: number, files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingSection(sIdx);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const data = await res.json();

        if (data.configured && data.url) {
          uploadedUrls.push(data.url);
        } else {
          // Fallback to base64 if Cloudinary env vars are not configured yet
          const dataUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve(typeof reader.result === "string" ? reader.result : "");
            reader.readAsDataURL(file);
          });
          if (dataUrl) uploadedUrls.push(dataUrl);
        }
      }
      if (uploadedUrls.length > 0) {
        const current = sections[sIdx]?.images || [];
        updateSection(sIdx, { images: [...current, ...uploadedUrls] });
      }
    } finally {
      setUploadingSection(null);
    }
  };

  const addImageUrl = (sIdx: number) => {
    const url = (urlInputs[sIdx] || "").trim();
    if (!url) return;
    const current = sections[sIdx]?.images || [];
    updateSection(sIdx, { images: [...current, url] });
    setUrlInputs((prev) => ({ ...prev, [sIdx]: "" }));
  };

  const removeImage = (sIdx: number, iIdx: number) => {
    const current = sections[sIdx]?.images || [];
    updateSection(sIdx, { images: current.filter((_, i) => i !== iIdx) });
  };

  const moveImage = (sIdx: number, iIdx: number, dir: -1 | 1) => {
    const imgs = [...(sections[sIdx]?.images || [])];
    const target = iIdx + dir;
    if (target < 0 || target >= imgs.length) return;
    [imgs[iIdx], imgs[target]] = [imgs[target], imgs[iIdx]];
    updateSection(sIdx, { images: imgs });
  };

  const handleDropImage = (targetSIdx: number, targetIIdx: number) => {
    if (!dragState) return;
    const { sIdx: fromS, iIdx: fromI } = dragState;
    setDragState(null);
    if (fromS === targetSIdx && fromI === targetIIdx) return;

    const copy = sections.map((s) => ({ ...s, images: [...s.images] }));
    const [moved] = copy[fromS].images.splice(fromI, 1);
    if (!moved) return;
    copy[targetSIdx].images.splice(targetIIdx, 0, moved);
    onChange(copy);
  };

  return (
    <div className="pt-3 border-t border-slate-200 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-xs font-bold text-slate-900">
            Villa Tour — Room-by-Room Drag &amp; Drop Organizer
          </h3>
          <p className="text-[11px] text-slate-500">
            Images upload karein aur drag-and-drop se Villa Tour me unki exact position set karein
          </p>
        </div>
        <button
          type="button"
          onClick={addSection}
          className="px-3 py-1.5 rounded-lg bg-[#206bc4] hover:bg-[#1a5aa8] text-white font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" /> Add Room
        </button>
      </div>

      <div className="space-y-3">
        {sections.map((sec, sIdx) => (
          <div
            key={sIdx}
            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
          >
            {/* Room Header + Reorder */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-bold shrink-0">
                  #{sIdx + 1}
                </span>
                <input
                  type="text"
                  value={sec.title}
                  onChange={(e) => updateSection(sIdx, { title: e.target.value })}
                  placeholder="Room Name (e.g., Living room, Bedroom 1, Pool)"
                  className="flex-1 h-9 sm:h-8 px-2.5 rounded-md border border-slate-300 bg-white font-semibold text-xs"
                />
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveSection(sIdx, -1)}
                  disabled={sIdx === 0}
                  className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-40 cursor-pointer"
                  title="Move Room Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(sIdx, 1)}
                  disabled={sIdx === sections.length - 1}
                  className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 disabled:opacity-40 cursor-pointer"
                  title="Move Room Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeSection(sIdx)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                  title="Remove room section"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <input
              type="text"
              value={sec.subtitle || ""}
              onChange={(e) => updateSection(sIdx, { subtitle: e.target.value })}
              placeholder="Amenities / Details (e.g., King bed · AC · Attached bath)"
              className="w-full h-8 px-2.5 rounded-md border border-slate-300 bg-white text-[11px]"
            />

            {/* Upload + Add URL Controls */}
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:py-1.5 rounded-lg bg-white border border-dashed border-[#206bc4] text-[#206bc4] hover:bg-blue-50 text-xs sm:text-[11px] font-semibold cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5" />
                {uploadingSection === sIdx ? "Uploading..." : "Upload Photos"}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploadingSection === sIdx}
                  className="hidden"
                  onChange={(e) => handleFileUpload(sIdx, e.target.files)}
                />
              </label>

              <div className="flex flex-1 gap-1.5">
                <input
                  type="text"
                  value={urlInputs[sIdx] || ""}
                  onChange={(e) =>
                    setUrlInputs((prev) => ({ ...prev, [sIdx]: e.target.value }))
                  }
                  placeholder="Or paste image URL (/storage/...)"
                  className="flex-1 h-9 sm:h-8 px-2.5 rounded-md border border-slate-300 bg-white text-xs sm:text-[11px]"
                />
                <button
                  type="button"
                  onClick={() => addImageUrl(sIdx)}
                  className="px-3 h-9 sm:h-8 rounded-md bg-slate-800 text-white text-xs sm:text-[11px] font-semibold cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Live Website Bento Preview Grid (Drag & Drop directly in exact tour layout) */}
            {sec.images.length > 0 ? (
              <div className="grid grid-cols-2 grid-flow-dense gap-2 max-w-2xl">
                {sec.images.map((img, iIdx) => {
                  const meta = imgMeta[img];
                  const isPortrait = meta ? meta.h > meta.w * 1.05 : false;
                  const isWide = !isPortrait && iIdx % 3 === 0;
                  return (
                    <div
                      key={`${img.slice(0, 30)}-${iIdx}`}
                      draggable
                      onDragStart={() => setDragState({ sIdx, iIdx })}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDropImage(sIdx, iIdx)}
                      className={`group relative w-full rounded-lg overflow-hidden border bg-white shadow-xs cursor-grab active:cursor-grabbing ${
                        isPortrait
                          ? "row-span-2 h-full min-h-[220px]"
                          : isWide
                          ? "col-span-2 aspect-[16/10]"
                          : "aspect-[4/3]"
                      } ${
                        dragState?.sIdx === sIdx && dragState?.iIdx === iIdx
                          ? "border-[#ff7000] ring-2 ring-[#ff7000]/40 opacity-70"
                          : "border-slate-200"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${sec.title} ${iIdx + 1}`}
                        onLoad={(e) => detectImageFit(img, e)}
                        className="w-full h-full object-cover pointer-events-none"
                      />

                      {/* Position + Dimension Fit Recommendation Badge */}
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-white text-[9px] font-bold inline-flex items-center gap-0.5">
                        <GripVertical className="w-2.5 h-2.5" />
                        #{iIdx + 1}
                      </span>
                      {imgMeta[img] && (
                        <span
                          className={`absolute bottom-8 left-1.5 px-1.5 py-0.5 rounded text-[9px] font-semibold ${imgMeta[img].badgeClass}`}
                          title={`${imgMeta[img].w}×${imgMeta[img].h}px`}
                        >
                          {imgMeta[img].w}×{imgMeta[img].h} • {imgMeta[img].fit}
                        </span>
                      )}

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => removeImage(sIdx, iIdx)}
                        className="absolute top-1.5 right-1.5 w-7 h-7 sm:w-5 sm:h-5 rounded-full bg-red-600 text-white flex items-center justify-center opacity-95 hover:opacity-100 cursor-pointer shadow"
                        title="Remove photo"
                      >
                        <X className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                      </button>

                      {/* Quick Left / Right Buttons (always visible on touchscreens, hover on desktop) */}
                      <div className="absolute bottom-1.5 left-1.5 right-1.5 flex justify-between opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition">
                        <button
                          type="button"
                          onClick={() => moveImage(sIdx, iIdx, -1)}
                          disabled={iIdx === 0}
                          className="w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-white/95 text-slate-800 flex items-center justify-center shadow disabled:opacity-30 cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(sIdx, iIdx, 1)}
                          disabled={iIdx === sec.images.length - 1}
                          className="w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-white/95 text-slate-800 flex items-center justify-center shadow disabled:opacity-30 cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-[11px] text-slate-400 italic">
                No photos in this room yet. Upload or add an image URL above.
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
