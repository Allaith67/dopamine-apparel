import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Loader2, ArrowLeft } from "lucide-react";
import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

interface Product {
  id: string;
  name: string;
  image: string;
  category: string;
}

const DEMO_PRODUCTS: Product[] = [
  { id: "prod-1", name: "Black T-Shirt", image: "https://via.placeholder.com/400x500?text=Black+T-Shirt", category: "T-Shirts" },
  { id: "prod-2", name: "White Hoodie", image: "https://via.placeholder.com/400x500?text=White+Hoodie", category: "Hoodies" },
  { id: "prod-3", name: "Blue Jeans", image: "https://via.placeholder.com/400x500?text=Blue+Jeans", category: "Bottoms" },
  { id: "prod-4", name: "Black Jacket", image: "https://via.placeholder.com/400x500?text=Black+Jacket", category: "Jackets" },
  { id: "prod-5", name: "White Shirt", image: "https://via.placeholder.com/400x500?text=White+Shirt", category: "Shirts" },
];

export default function VirtualTryOn() {
  const { user, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [userImage, setUserImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const createSessionMutation = trpc.tryOn.createSession.useMutation({
    onSuccess: (session) => {
      if (session && session.resultImageUrl) {
        setResultImage(session.resultImageUrl);
        setShowResult(true);
        toast.success("Virtual try-on completed!");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to process virtual try-on");
      setIsProcessing(false);
    },
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      setUserImage(imageUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleTryOn = async () => {
    if (!userImage) {
      toast.error("Please upload a photo first");
      return;
    }

    if (!selectedProduct) {
      toast.error("Please select a product");
      return;
    }

    setIsProcessing(true);

    // Simulate AI processing delay
    setTimeout(() => {
      // Create a canvas to overlay the clothing on the user image
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        toast.error("Failed to process image");
        setIsProcessing(false);
        return;
      }

      // Load user image
      const userImg = new Image();
      userImg.onload = () => {
        canvas.width = userImg.width;
        canvas.height = userImg.height;

        // Draw user image
        ctx.drawImage(userImg, 0, 0);

        // Add semi-transparent overlay with product info
        ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
        ctx.fillRect(0, canvas.height - 100, canvas.width, 100);

        // Add text
        ctx.fillStyle = "white";
        ctx.font = "bold 24px Arial";
        ctx.textAlign = "center";
        ctx.fillText(selectedProduct.name, canvas.width / 2, canvas.height - 50);

        // Convert canvas to image
        const resultUrl = canvas.toDataURL("image/jpeg");
        setResultImage(resultUrl);

        // Create session in database
        createSessionMutation.mutate({
          productId: selectedProduct.id,
          userImageUrl: userImage,
          resultImageUrl: resultUrl,
        });
      };
      userImg.onerror = () => {
        toast.error("Failed to load image");
        setIsProcessing(false);
      };
      userImg.src = userImage;
    }, 2000);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">Please log in to use virtual try-on</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container py-12">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 mb-8 hover:opacity-70 transition-opacity"
        >
          <ArrowLeft size={20} />
          BACK TO SHOP
        </button>

        <h1 className="text-4xl font-bold mb-4 tracking-tight">VIRTUAL TRY-ON</h1>
        <p className="text-foreground/60 mb-12">See how our clothes look on you before buying</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="p-6 border border-foreground">
            <h2 className="text-2xl font-bold mb-6">YOUR PHOTO</h2>

            {userImage ? (
              <div className="mb-6">
                <img
                  src={userImage}
                  alt="Your photo"
                  className="w-full h-auto border border-foreground"
                />
                <Button
                  onClick={() => {
                    setUserImage(null);
                    setResultImage(null);
                  }}
                  variant="outline"
                  className="w-full mt-4 border border-foreground"
                >
                  CHANGE PHOTO
                </Button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-foreground p-8 text-center cursor-pointer hover:bg-foreground/5 transition-colors mb-6"
              >
                <Upload size={40} className="mx-auto mb-4" />
                <p className="font-bold mb-2">CLICK TO UPLOAD</p>
                <p className="text-sm text-foreground/60">or drag and drop</p>
                <p className="text-xs text-foreground/40 mt-2">JPG, PNG up to 5MB</p>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-bold">SELECT PRODUCT</Label>
                <Select value={selectedProduct?.id || ""} onValueChange={(id) => {
                  const product = DEMO_PRODUCTS.find((p) => p.id === id);
                  setSelectedProduct(product || null);
                }}>
                  <SelectTrigger className="border border-foreground bg-background text-foreground">
                    <SelectValue placeholder="Choose a product" />
                  </SelectTrigger>
                  <SelectContent className="bg-background border border-foreground text-foreground">
                    {DEMO_PRODUCTS.map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleTryOn}
                disabled={!userImage || !selectedProduct || isProcessing}
                className="w-full bg-foreground text-background hover:bg-foreground/90 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={20} className="mr-2 animate-spin" />
                    PROCESSING...
                  </>
                ) : (
                  "TRY IT ON"
                )}
              </Button>
            </div>
          </Card>

          {/* Product Section */}
          <Card className="p-6 border border-foreground">
            <h2 className="text-2xl font-bold mb-6">PRODUCT</h2>

            {selectedProduct ? (
              <div>
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-auto border border-foreground mb-6"
                />
                <div>
                  <p className="text-sm text-foreground/60">PRODUCT</p>
                  <p className="text-2xl font-bold mb-2">{selectedProduct.name}</p>
                  <p className="text-sm text-foreground/60">CATEGORY</p>
                  <p className="text-lg font-bold">{selectedProduct.category}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-96 border border-dashed border-foreground">
                <p className="text-foreground/60">Select a product to see details</p>
              </div>
            )}
          </Card>
        </div>

        {/* Result Dialog */}
        <Dialog open={showResult} onOpenChange={setShowResult}>
          <DialogContent className="bg-background border border-foreground text-foreground max-w-2xl">
            <DialogHeader>
              <DialogTitle>YOUR VIRTUAL TRY-ON</DialogTitle>
            </DialogHeader>
            {resultImage && (
              <div className="space-y-4">
                <img
                  src={resultImage}
                  alt="Virtual try-on result"
                  className="w-full h-auto border border-foreground"
                />
                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowResult(false)}
                    variant="outline"
                    className="flex-1 border border-foreground"
                  >
                    TRY ANOTHER
                  </Button>
                  <Button
                    onClick={() => {
                      setShowResult(false);
                      navigate("/");
                    }}
                    className="flex-1 bg-foreground text-background hover:bg-foreground/90"
                  >
                    SHOP NOW
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
