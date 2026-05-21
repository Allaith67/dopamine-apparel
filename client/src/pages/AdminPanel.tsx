import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Lock, Plus, Edit2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

interface BankAccount {
  id: number;
  bankName: string;
  accountHolder: string;
  accountNumber: string;
  iban: string;
  swiftCode: string;
  currency: string;
  isActive: boolean | null;
  createdAt?: Date;
  updatedAt?: Date;
  userId?: number;
  accountType?: string;
}

export default function AdminPanel() {
  const { user, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();
  const [showDialog, setShowDialog] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Partial<BankAccount>>({
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    iban: "",
    swiftCode: "",
    currency: "AED",
    isActive: true,
  });

  const { data: bankAccounts = [], isLoading: accountsLoading } = trpc.bankAccount.getAccounts.useQuery(undefined, {
    enabled: !!user && user.role === "admin",
  });

  const createAccountMutation = trpc.bankAccount.createAccount.useMutation({
    onSuccess: (): void => {
      toast.success("Bank account added successfully!");
      setShowDialog(false);
      setFormData({
        bankName: "",
        accountHolder: "",
        accountNumber: "",
        iban: "",
        swiftCode: "",
        currency: "AED",
        isActive: true,
      });
      setEditingId(null);
    },
    onError: (error: any): void => {
      toast.error(error.message || "Failed to add bank account");
    },
  });

  const deleteAccountMutation = trpc.bankAccount.deleteAccount.useMutation({
    onSuccess: (): void => {
      toast.success("Bank account deleted successfully!");
    },
    onError: (error: any): void => {
      toast.error(error.message || "Failed to delete bank account");
    },
  });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">You don't have permission to access this page</p>
          <Button onClick={() => navigate("/")} className="bg-foreground text-background">
            GO HOME
          </Button>
        </div>
      </div>
    );
  }

  const handleSubmit = (): void => {
    if (!formData.bankName || !formData.accountHolder || !formData.accountNumber) {
      toast.error("Please fill in all required fields");
      return;
    }

    createAccountMutation.mutate({
      bankName: formData.bankName,
      accountHolder: formData.accountHolder,
      accountNumber: formData.accountNumber,
      iban: formData.iban || "",
      swiftCode: formData.swiftCode || "",
      currency: formData.currency || "AED",
      isActive: formData.isActive !== false,
    });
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

        <h1 className="text-4xl font-bold mb-4 tracking-tight">ADMIN PANEL</h1>
        <p className="text-foreground/60 mb-12">Manage bank accounts and payment settings</p>

        {/* Bank Accounts Section */}
        <Card className="p-6 border border-foreground mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">BANK ACCOUNTS</h2>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({
                  bankName: "",
                  accountHolder: "",
                  accountNumber: "",
                  iban: "",
                  swiftCode: "",
                  currency: "AED",
                  isActive: true,
                });
                setShowDialog(true);
              }}
              className="bg-foreground text-background hover:bg-foreground/90 flex items-center gap-2"
            >
              <Plus size={20} />
              ADD ACCOUNT
            </Button>
          </div>

          {accountsLoading ? (
            <div className="text-center py-8">Loading accounts...</div>
          ) : bankAccounts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-foreground/60 mb-4">No bank accounts added yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bankAccounts.map((account: BankAccount) => (
                <div key={account.id} className="border border-foreground p-4 flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold">{account.bankName}</h3>
                      {account.isActive ? (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1">ACTIVE</span>
                      ) : (
                        <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1">INACTIVE</span>
                      )}
                    </div>
                    <p className="text-sm text-foreground/60">Account Holder: {account.accountHolder}</p>
                    <p className="text-sm text-foreground/60 flex items-center gap-1">
                      <Lock size={16} />
                      Account Number: ••••{account.accountNumber.slice(-4)}
                    </p>
                    <p className="text-sm text-foreground/60">IBAN: {account.iban}</p>
                    <p className="text-sm text-foreground/60">SWIFT: {account.swiftCode}</p>
                    <p className="text-sm text-foreground/60">Currency: {account.currency}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        setEditingId(account.id);
                        setFormData(account);
                        setShowDialog(true);
                      }}
                      variant="outline"
                      className="border border-foreground"
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      onClick={() => deleteAccountMutation.mutate({ id: account.id })}
                      variant="outline"
                      className="border border-foreground text-red-600"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Security Notice */}
        <Card className="p-6 border border-foreground bg-foreground/5">
          <div className="flex items-start gap-3">
            <Lock size={24} className="text-foreground/60 mt-1" />
            <div>
              <h3 className="font-bold mb-2">SECURITY NOTICE</h3>
              <p className="text-sm text-foreground/60">
                All bank account information is encrypted and securely stored. Only admin users can access this panel.
                Account numbers are masked for security purposes.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Bank Account Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-background border border-foreground text-foreground">
          <DialogHeader>
            <DialogTitle>{editingId ? "EDIT ACCOUNT" : "ADD BANK ACCOUNT"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-bold">BANK NAME *</Label>
              <Input
                value={formData.bankName || ""}
                onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                placeholder="e.g., First Abu Dhabi Bank"
                className="border border-foreground bg-background text-foreground"
              />
            </div>

            <div>
              <Label className="text-sm font-bold">ACCOUNT HOLDER *</Label>
              <Input
                value={formData.accountHolder || ""}
                onChange={(e) => setFormData({ ...formData, accountHolder: e.target.value })}
                placeholder="e.g., ALLAITH WAEL WANNOUS"
                className="border border-foreground bg-background text-foreground"
              />
            </div>

            <div>
              <Label className="text-sm font-bold">ACCOUNT NUMBER *</Label>
              <Input
                value={formData.accountNumber || ""}
                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                placeholder="e.g., 9386496109800001"
                className="border border-foreground bg-background text-foreground"
                type="password"
              />
            </div>

            <div>
              <Label className="text-sm font-bold">IBAN</Label>
              <Input
                value={formData.iban || ""}
                onChange={(e) => setFormData({ ...formData, iban: e.target.value })}
                placeholder="e.g., AE730359386496109800001"
                className="border border-foreground bg-background text-foreground"
              />
            </div>

            <div>
              <Label className="text-sm font-bold">SWIFT CODE</Label>
              <Input
                value={formData.swiftCode || ""}
                onChange={(e) => setFormData({ ...formData, swiftCode: e.target.value })}
                placeholder="e.g., NBADAEAAXXX"
                className="border border-foreground bg-background text-foreground"
              />
            </div>

            <div>
              <Label className="text-sm font-bold">CURRENCY</Label>
              <Input
                value={formData.currency || "AED"}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                placeholder="e.g., AED"
                className="border border-foreground bg-background text-foreground"
              />
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowDialog(false)}
                className="flex-1 border border-foreground"
              >
                CANCEL
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1 bg-foreground text-background hover:bg-foreground/90"
              >
                {editingId ? "UPDATE" : "ADD"} ACCOUNT
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
