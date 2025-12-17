import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";

export default function Withdraw() {
  const [selectedOption, setSelectedOption] =
    useState<"bank" | "crypto">("bank");

  const [bankForm, setBankForm] = useState({
    amount: "",
    name: "",
    accountNumber: "",
    ifscCode: "",
    branch: "",
    contactNumber: "",
  });

  const [cryptoForm, setCryptoForm] = useState({
    amount: "",
    cryptoName: "",
    recipientAddress: "",
    email: "",
  });

  const handleBankSubmit = async () => {
    const savedUser = localStorage.getItem("customerUser");
    const customer = savedUser ? JSON.parse(savedUser) : null;

    if (!customer?.id) {
      alert("User not logged in");
      return;
    }

    if (!bankForm.amount) {
      alert("Please enter amount");
      return;
    }

    const { error } = await supabase.from("withdrawals").insert([
      {
        customer_id: customer.id,
        amount: parseFloat(bankForm.amount),
        crypto: "BANK",
        wallet_address: JSON.stringify({
          name: bankForm.name,
          accountNumber: bankForm.accountNumber,
          ifscCode: bankForm.ifscCode,
          branch: bankForm.branch,
          contactNumber: bankForm.contactNumber,
        }),
        status: "pending",
      },
    ]);

    if (error) {
      console.error("Bank withdraw error:", error);
      alert("Failed to submit bank withdrawal");
      return;
    }

    alert("Bank withdrawal request submitted!");
    setBankForm({
      amount: "",
      name: "",
      accountNumber: "",
      ifscCode: "",
      branch: "",
      contactNumber: "",
    });
  };

  const handleCryptoSend = async () => {
    const savedUser = localStorage.getItem("customerUser");
    const customer = savedUser ? JSON.parse(savedUser) : null;

    if (!customer?.id) {
      alert("User not logged in");
      return;
    }

    if (!cryptoForm.amount) {
      alert("Please enter amount");
      return;
    }

    const { error } = await supabase.from("withdrawals").insert([
      {
        customer_id: customer.id,
        amount: parseFloat(cryptoForm.amount),
        crypto: cryptoForm.cryptoName,
        wallet_address: cryptoForm.recipientAddress,
        status: "pending",
      },
    ]);

    if (error) {
      console.error("Crypto withdraw error:", error);
      alert("Failed to submit crypto withdrawal");
      return;
    }

    alert("Crypto withdrawal request submitted!");
    setCryptoForm({
      amount: "",
      cryptoName: "",
      recipientAddress: "",
      email: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#0b0e11] text-white font-sans p-6">
      <div className="max-w-3xl mx-auto bg-[#1e2329] p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold text-yellow-400 mb-4">
          Withdraw
        </h2>

        <div className="flex gap-4 mb-6">
          <Button
            variant={selectedOption === "bank" ? "default" : "outline"}
            onClick={() => setSelectedOption("bank")}
          >
            Bank
          </Button>
          <Button
            variant={selectedOption === "crypto" ? "default" : "outline"}
            onClick={() => setSelectedOption("crypto")}
          >
            Crypto
          </Button>
        </div>

        {selectedOption === "bank" && (
          <div>
            <h3 className="text-lg mb-4">Bank Withdrawal</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="bankAmount">Amount</Label>
                <Input
                  id="bankAmount"
                  type="number"
                  value={bankForm.amount}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, amount: e.target.value })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={bankForm.name}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, name: e.target.value })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <div>
                <Label htmlFor="accountNumber">Account Number</Label>
                <Input
                  id="accountNumber"
                  value={bankForm.accountNumber}
                  onChange={(e) =>
                    setBankForm({
                      ...bankForm,
                      accountNumber: e.target.value,
                    })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <div>
                <Label htmlFor="ifscCode">IFSC Code</Label>
                <Input
                  id="ifscCode"
                  value={bankForm.ifscCode}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, ifscCode: e.target.value })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <div>
                <Label htmlFor="branch">Branch</Label>
                <Input
                  id="branch"
                  value={bankForm.branch}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, branch: e.target.value })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <div>
                <Label htmlFor="contactNumber">Contact Number</Label>
                <Input
                  id="contactNumber"
                  value={bankForm.contactNumber}
                  onChange={(e) =>
                    setBankForm({
                      ...bankForm,
                      contactNumber: e.target.value,
                    })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <Button
                onClick={handleBankSubmit}
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-black"
              >
                Submit
              </Button>
            </div>
          </div>
        )}

        {selectedOption === "crypto" && (
          <div>
            <h3 className="text-lg mb-4">Crypto Withdrawal</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="cryptoAmount">Amount</Label>
                <Input
                  id="cryptoAmount"
                  type="number"
                  value={cryptoForm.amount}
                  onChange={(e) =>
                    setCryptoForm({ ...cryptoForm, amount: e.target.value })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <div>
                <Label htmlFor="cryptoName">Crypto Name</Label>
                <Input
                  id="cryptoName"
                  value={cryptoForm.cryptoName}
                  onChange={(e) =>
                    setCryptoForm({
                      ...cryptoForm,
                      cryptoName: e.target.value,
                    })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <div>
                <Label htmlFor="recipientAddress">Recipient Address</Label>
                <Input
                  id="recipientAddress"
                  value={cryptoForm.recipientAddress}
                  onChange={(e) =>
                    setCryptoForm({
                      ...cryptoForm,
                      recipientAddress: e.target.value,
                    })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={cryptoForm.email}
                  onChange={(e) =>
                    setCryptoForm({ ...cryptoForm, email: e.target.value })
                  }
                  className="bg-[#2b3139] border-gray-600"
                />
              </div>
              <Button
                onClick={handleCryptoSend}
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-black"
              >
                Send
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
