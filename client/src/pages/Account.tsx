import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Edit2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface AddressFormData {
  fullName: string;
  phoneNumber: string;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export default function Account() {
  const { user, loading: authLoading } = useAuth();
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<number | null>(null);

  const { data: addresses = [], isLoading: addressesLoading, refetch: refetchAddresses } = trpc.profile.getAddresses.useQuery(undefined, {
    enabled: !!user,
  });

  const createAddressMutation = trpc.profile.createAddress.useMutation({
    onSuccess: () => {
      toast.success("Address added successfully");
      setIsAddressDialogOpen(false);
      refetchAddresses();
      reset();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to add address");
    },
  });

  const updateAddressMutation = trpc.profile.updateAddress.useMutation({
    onSuccess: () => {
      toast.success("Address updated successfully");
      setIsAddressDialogOpen(false);
      refetchAddresses();
      reset();
      setEditingAddressId(null);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update address");
    },
  });

  const deleteAddressMutation = trpc.profile.deleteAddress.useMutation({
    onSuccess: () => {
      toast.success("Address deleted successfully");
      refetchAddresses();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete address");
    },
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<AddressFormData>({
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      streetAddress: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
      isDefault: false,
    },
  });

  const onSubmit = (data: AddressFormData) => {
    if (editingAddressId) {
      updateAddressMutation.mutate({
        id: editingAddressId,
        ...data,
      });
    } else {
      createAddressMutation.mutate(data);
    }
  };

  const handleEditAddress = (address: any) => {
    setEditingAddressId(address.id);
    reset({
      fullName: address.fullName,
      phoneNumber: address.phoneNumber,
      streetAddress: address.streetAddress,
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      country: address.country,
      isDefault: address.isDefault,
    });
    setIsAddressDialogOpen(true);
  };

  const handleDeleteAddress = (id: number) => {
    if (confirm("Are you sure you want to delete this address?")) {
      deleteAddressMutation.mutate({ id });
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
        <div className="text-center">Please log in to view your account</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container py-12">
        <h1 className="text-4xl font-bold mb-12 tracking-tight">MY ACCOUNT</h1>

        {/* Profile Section */}
        <Card className="mb-12 p-6 border border-foreground">
          <h2 className="text-2xl font-bold mb-6">PROFILE</h2>
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-bold">NAME</Label>
              <p className="text-lg">{user.name || "Not set"}</p>
            </div>
            <div>
              <Label className="text-sm font-bold">EMAIL</Label>
              <p className="text-lg">{user.email || "Not set"}</p>
            </div>
            <div>
              <Label className="text-sm font-bold">MEMBER SINCE</Label>
              <p className="text-lg">{new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        </Card>

        {/* Addresses Section */}
        <Card className="p-6 border border-foreground">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">SHIPPING ADDRESSES</h2>
            <Dialog open={isAddressDialogOpen} onOpenChange={setIsAddressDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  className="bg-foreground text-background hover:bg-foreground/90"
                  onClick={() => {
                    setEditingAddressId(null);
                    reset();
                  }}
                >
                  <Plus size={20} className="mr-2" />
                  ADD ADDRESS
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-background border border-foreground text-foreground">
                <DialogHeader>
                  <DialogTitle>{editingAddressId ? "EDIT ADDRESS" : "ADD NEW ADDRESS"}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="fullName" className="text-sm font-bold">FULL NAME</Label>
                    <Input
                      id="fullName"
                      {...register("fullName", { required: "Full name is required" })}
                      className="border border-foreground bg-background text-foreground"
                      placeholder="John Doe"
                    />
                    {errors.fullName && <span className="text-red-500 text-sm">{errors.fullName.message}</span>}
                  </div>

                  <div>
                    <Label htmlFor="phoneNumber" className="text-sm font-bold">PHONE NUMBER</Label>
                    <Input
                      id="phoneNumber"
                      {...register("phoneNumber", { required: "Phone number is required" })}
                      className="border border-foreground bg-background text-foreground"
                      placeholder="+971501234567"
                    />
                    {errors.phoneNumber && <span className="text-red-500 text-sm">{errors.phoneNumber.message}</span>}
                  </div>

                  <div>
                    <Label htmlFor="streetAddress" className="text-sm font-bold">STREET ADDRESS</Label>
                    <Input
                      id="streetAddress"
                      {...register("streetAddress", { required: "Street address is required" })}
                      className="border border-foreground bg-background text-foreground"
                      placeholder="123 Main Street"
                    />
                    {errors.streetAddress && <span className="text-red-500 text-sm">{errors.streetAddress.message}</span>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city" className="text-sm font-bold">CITY</Label>
                      <Input
                        id="city"
                        {...register("city", { required: "City is required" })}
                        className="border border-foreground bg-background text-foreground"
                        placeholder="Dubai"
                      />
                      {errors.city && <span className="text-red-500 text-sm">{errors.city.message}</span>}
                    </div>
                    <div>
                      <Label htmlFor="state" className="text-sm font-bold">STATE</Label>
                      <Input
                        id="state"
                        {...register("state", { required: "State is required" })}
                        className="border border-foreground bg-background text-foreground"
                        placeholder="Dubai"
                      />
                      {errors.state && <span className="text-red-500 text-sm">{errors.state.message}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="postalCode" className="text-sm font-bold">POSTAL CODE</Label>
                      <Input
                        id="postalCode"
                        {...register("postalCode", { required: "Postal code is required" })}
                        className="border border-foreground bg-background text-foreground"
                        placeholder="12345"
                      />
                      {errors.postalCode && <span className="text-red-500 text-sm">{errors.postalCode.message}</span>}
                    </div>
                    <div>
                      <Label htmlFor="country" className="text-sm font-bold">COUNTRY</Label>
                      <Input
                        id="country"
                        {...register("country", { required: "Country is required" })}
                        className="border border-foreground bg-background text-foreground"
                        placeholder="UAE"
                      />
                      {errors.country && <span className="text-red-500 text-sm">{errors.country.message}</span>}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-foreground text-background hover:bg-foreground/90"
                    disabled={createAddressMutation.isPending || updateAddressMutation.isPending}
                  >
                    {editingAddressId ? "UPDATE ADDRESS" : "ADD ADDRESS"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {addressesLoading ? (
            <div className="text-center py-8">Loading addresses...</div>
          ) : addresses.length === 0 ? (
            <div className="text-center py-8 border-t border-foreground pt-8">
              <p className="text-foreground/60 mb-4">No addresses added yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {addresses.map((address) => (
                <div key={address.id} className="border border-foreground p-4 flex justify-between items-start">
                  <div>
                    <p className="font-bold">{address.fullName}</p>
                    <p className="text-sm text-foreground/80">{address.streetAddress}</p>
                    <p className="text-sm text-foreground/80">{address.city}, {address.state} {address.postalCode}</p>
                    <p className="text-sm text-foreground/80">{address.country}</p>
                    <p className="text-sm text-foreground/80">📞 {address.phoneNumber}</p>
                    {address.isDefault && <span className="text-xs font-bold text-accent mt-2 inline-block">DEFAULT</span>}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditAddress(address)}
                      className="border border-foreground"
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteAddress(address.id)}
                      className="border border-foreground"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
