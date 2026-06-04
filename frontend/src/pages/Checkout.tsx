import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, CreditCard, Smartphone } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

interface CartItem {
  productId: string;
  productName: string;
  quantity: number;
  price: string;
  selectedColor: string;
}

type PaymentMethod = "google_pay" | "apple_pay" | "card";

export default function Checkout() {
  const { user, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("google_pay");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);

  const { data: addresses = [], isLoading: addressesLoading } = trpc.profile.getAddresses.useQuery(undefined, {
    enabled: !!user,
  });

  const createOrderMutation = trpc.orders.createOrder.useMutation({
    onSuccess: (order) => {
      toast.success("Order placed successfully!");
      setShowPaymentDialog(false);
      navigate("/orders");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create order");
      setIsProcessing(false);
    },
  });

  useEffect(() => {
    // Get cart items from localStorage
    const cart = localStorage.getItem("cart");
    if (cart) {
      setCartItems(JSON.parse(cart));
    }
  }, []);

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0).toFixed(2);
  };

  const handlePayment = async () => {
    if (!selectedAddressId) {
      toast.error("Please select a shipping address");
      return;
    }

    setIsProcessing(true);

    const address = addresses.find((a) => a.id.toString() === selectedAddressId);
    if (!address) {
      toast.error("Invalid address selected");
      setIsProcessing(false);
      return;
    }

    const orderNumber = `ORD-${Date.now()}`;
    const total = calculateTotal();

    try {
      // Simulate payment processing
      if (paymentMethod === "google_pay") {
        // Google Pay processing
        await new Promise((resolve) => setTimeout(resolve, 2000));
        toast.success("Payment processed via Google Pay");
      } else if (paymentMethod === "apple_pay") {
        // Apple Pay processing
        await new Promise((resolve) => setTimeout(resolve, 2000));
        toast.success("Payment processed via Apple Pay");
      } else {
        // Card payment
        await new Promise((resolve) => setTimeout(resolve, 2000));
        toast.success("Payment processed via Card");
      }

      // Create order
      createOrderMutation.mutate({
        orderNumber,
        totalAmount: total,
        shippingAddress: JSON.stringify({
          fullName: address.fullName,
          phoneNumber: address.phoneNumber,
          streetAddress: address.streetAddress,
          city: address.city,
          state: address.state,
          postalCode: address.postalCode,
          country: address.country,
        }),
        paymentMethod,
        items: cartItems,
      });

      // Clear cart
      localStorage.removeItem("cart");
    } catch (error) {
      toast.error("Payment failed. Please try again.");
      setIsProcessing(false);
    }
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
        <div className="text-center">Please log in to checkout</div>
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

        <h1 className="text-4xl font-bold mb-12 tracking-tight">CHECKOUT</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2">
            <Card className="p-6 border border-foreground mb-8">
              <h2 className="text-2xl font-bold mb-6">ORDER SUMMARY</h2>
              {cartItems.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-foreground/60 mb-4">Your cart is empty</p>
                  <Button
                    onClick={() => navigate("/")}
                    className="bg-foreground text-background hover:bg-foreground/90"
                  >
                    CONTINUE SHOPPING
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex justify-between items-start border-b border-foreground pb-4">
                      <div>
                        <p className="font-bold">{item.productName}</p>
                        <p className="text-sm text-foreground/60">Color: {item.selectedColor}</p>
                        <p className="text-sm text-foreground/60">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-bold">${(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Shipping Address */}
            <Card className="p-6 border border-foreground">
              <h2 className="text-2xl font-bold mb-6">SHIPPING ADDRESS</h2>
              {addressesLoading ? (
                <div className="text-center py-8">Loading addresses...</div>
              ) : addresses.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-foreground/60 mb-4">No addresses found</p>
                  <Button
                    onClick={() => navigate("/account")}
                    className="bg-foreground text-background hover:bg-foreground/90"
                  >
                    ADD ADDRESS
                  </Button>
                </div>
              ) : (
                <Select value={selectedAddressId} onValueChange={setSelectedAddressId}>
                  <SelectTrigger className="border border-foreground bg-background text-foreground">
                    <SelectValue placeholder="Select shipping address" />
                  </SelectTrigger>
                  <SelectContent className="bg-background border border-foreground text-foreground">
                    {addresses.map((address) => (
                      <SelectItem key={address.id} value={address.id.toString()}>
                        {address.fullName} - {address.streetAddress}, {address.city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </Card>
          </div>

          {/* Payment Section */}
          <div>
            <Card className="p-6 border border-foreground sticky top-8">
              <h2 className="text-2xl font-bold mb-6">PAYMENT</h2>

              {/* Total */}
              <div className="mb-6 pb-6 border-b border-foreground">
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>${calculateTotal()}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Shipping</span>
                  <span>FREE</span>
                </div>
                <div className="flex justify-between text-lg font-bold mt-4">
                  <span>TOTAL</span>
                  <span>${calculateTotal()}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3 mb-6">
                <Label className="text-sm font-bold">PAYMENT METHOD</Label>

                <button
                  onClick={() => setPaymentMethod("google_pay")}
                  className={`w-full p-3 border-2 flex items-center gap-2 transition-all ${
                    paymentMethod === "google_pay"
                      ? "border-foreground bg-foreground/10"
                      : "border-foreground/30 hover:border-foreground"
                  }`}
                >
                  <Smartphone size={20} />
                  <span className="font-bold">GOOGLE PAY</span>
                </button>

                <button
                  onClick={() => setPaymentMethod("apple_pay")}
                  className={`w-full p-3 border-2 flex items-center gap-2 transition-all ${
                    paymentMethod === "apple_pay"
                      ? "border-foreground bg-foreground/10"
                      : "border-foreground/30 hover:border-foreground"
                  }`}
                >
                  <Smartphone size={20} />
                  <span className="font-bold">APPLE PAY</span>
                </button>

                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`w-full p-3 border-2 flex items-center gap-2 transition-all ${
                    paymentMethod === "card"
                      ? "border-foreground bg-foreground/10"
                      : "border-foreground/30 hover:border-foreground"
                  }`}
                >
                  <CreditCard size={20} />
                  <span className="font-bold">CARD</span>
                </button>
              </div>

              <Button
                onClick={() => setShowPaymentDialog(true)}
                disabled={cartItems.length === 0 || !selectedAddressId || isProcessing}
                className="w-full bg-foreground text-background hover:bg-foreground/90 disabled:opacity-50"
              >
                {isProcessing ? "PROCESSING..." : "COMPLETE PAYMENT"}
              </Button>

              <p className="text-xs text-foreground/60 mt-4 text-center">
                Your payment information is secure and encrypted.
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* Payment Confirmation Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="bg-background border border-foreground text-foreground">
          <DialogHeader>
            <DialogTitle>CONFIRM PAYMENT</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-bold">TOTAL AMOUNT</Label>
              <p className="text-2xl font-bold">${calculateTotal()} AED</p>
            </div>
            <div>
              <Label className="text-sm font-bold">PAYMENT METHOD</Label>
              <p className="text-lg font-bold">{paymentMethod.toUpperCase().replace("_", " ")}</p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowPaymentDialog(false)}
                className="flex-1 border border-foreground"
              >
                CANCEL
              </Button>
              <Button
                onClick={handlePayment}
                disabled={isProcessing}
                className="flex-1 bg-foreground text-background hover:bg-foreground/90"
              >
                {isProcessing ? "PROCESSING..." : "CONFIRM"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
