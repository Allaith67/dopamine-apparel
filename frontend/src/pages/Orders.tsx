import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function Orders() {
  const { user, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();

  const { data: orders = [], isLoading: ordersLoading } = trpc.orders.getOrders.useQuery(undefined, {
    enabled: !!user,
  });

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
        <div className="text-center">Please log in to view your orders</div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "shipped":
        return "bg-purple-100 text-purple-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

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

        <h1 className="text-4xl font-bold mb-12 tracking-tight">MY ORDERS</h1>

        {ordersLoading ? (
          <div className="text-center py-8">Loading orders...</div>
        ) : orders.length === 0 ? (
          <Card className="p-12 border border-foreground text-center">
            <p className="text-foreground/60 mb-4">No orders yet</p>
            <button
              onClick={() => navigate("/")}
              className="text-foreground font-bold hover:underline"
            >
              START SHOPPING
            </button>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id} className="p-6 border border-foreground">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">{order.orderNumber}</h2>
                    <p className="text-sm text-foreground/60">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className={`${getStatusColor(order.status)} font-bold`}>
                    {order.status.toUpperCase()}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 pb-4 border-b border-foreground">
                  <div>
                    <p className="text-sm text-foreground/60">TOTAL</p>
                    <p className="text-lg font-bold">${order.totalAmount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">PAYMENT METHOD</p>
                    <p className="text-lg font-bold">{order.paymentMethod.toUpperCase().replace("_", " ")}</p>
                  </div>
                  {order.trackingNumber && (
                    <div>
                      <p className="text-sm text-foreground/60">TRACKING</p>
                      <p className="text-lg font-bold">{order.trackingNumber}</p>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-sm font-bold mb-2">SHIPPING ADDRESS</p>
                  {(() => {
                    try {
                      const address = JSON.parse(order.shippingAddress);
                      return (
                        <div className="text-sm text-foreground/80">
                          <p>{address.fullName}</p>
                          <p>{address.streetAddress}</p>
                          <p>{address.city}, {address.state} {address.postalCode}</p>
                          <p>{address.country}</p>
                          <p>📞 {address.phoneNumber}</p>
                        </div>
                      );
                    } catch {
                      return <p className="text-sm text-foreground/80">{order.shippingAddress}</p>;
                    }
                  })()}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
