import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageIcon, Loader2, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreatePost } from "../hooks/useQueries";

interface CreatePostModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CreatePostModal({
  open,
  onClose,
}: CreatePostModalProps) {
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const createPost = useCreatePost();

  const handleSubmit = async () => {
    if (!content.trim()) return;
    try {
      await createPost.mutateAsync({
        content: content.trim(),
        imageUrl: imageUrl.trim() || null,
      });
      toast.success("Post created!");
      setContent("");
      setImageUrl("");
      onClose();
    } catch {
      toast.error("Failed to create post. Please try again.");
    }
  };

  const previewImageUrl = imageUrl.trim() || null;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-sm mx-auto rounded-2xl border-border bg-card p-0 overflow-hidden"
        data-ocid="create_post.dialog"
      >
        <DialogHeader className="px-4 pt-4 pb-3 border-b border-border">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-semibold">
              New Post
            </DialogTitle>
            <button
              type="button"
              className="p-1 rounded-full hover:bg-muted transition-colors"
              onClick={onClose}
              data-ocid="create_post.close_button"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </DialogHeader>

        <div className="px-4 py-4 space-y-4">
          {/* Image preview */}
          {previewImageUrl && (
            <motion.div
              className="w-full aspect-video rounded-xl overflow-hidden bg-muted"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <img
                src={previewImageUrl}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </motion.div>
          )}

          {/* Content textarea */}
          <div>
            <Textarea
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="resize-none border-border bg-muted/50 rounded-xl min-h-[100px] text-sm"
              maxLength={500}
              data-ocid="create_post.textarea"
            />
            <div className="flex justify-end mt-1">
              <span className="text-xs text-muted-foreground">
                {content.length}/500
              </span>
            </div>
          </div>

          {/* Image URL */}
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1.5">
              <ImageIcon className="w-3 h-3" /> Image URL (optional)
            </Label>
            <Input
              placeholder="https://example.com/image.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="h-9 text-sm rounded-xl border-border bg-muted/50"
            />
          </div>

          {/* Submit */}
          <Button
            className="w-full h-11 rounded-xl bg-brand hover:bg-brand/90 text-white border-0 font-semibold shadow-brand"
            onClick={handleSubmit}
            disabled={!content.trim() || createPost.isPending}
            data-ocid="create_post.submit_button"
          >
            {createPost.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Posting...
              </>
            ) : (
              "Share Post"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
