import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import KYCStatusBanner from "@/components/KYCStatusBanner";

export default function KYC() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    panCard: "",
    aadharCard: "",
    bankName: "",
    accountNumber: "",
    ifscCode: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const savedUser = localStorage.getItem("customerUser");
    const customer = savedUser ? JSON.parse(savedUser) : null;

    if (!customer?.id) {
      alert("User not logged in. Please login first.");
      return;
    }

    // Insert KYC request
    const { error } = await supabase.from("kyc_requests").insert([
      {
        customer_id: customer.id,
        document_type: "bank_kyc",
        document_url: JSON.stringify(formData),
        status: "pending",
      },
    ]);

    if (error) {
      console.error("KYC ERROR:", error);
      alert("❌ KYC upload failed, try again");
      return;
    }

    // 🔥 Also set customer's kyc_status to pending
    await supabase
      .from("customers")
      .update({ kyc_status: "pending" })
      .eq("id", customer.id);

    alert("✔ KYC submitted successfully! Admin will verify.");

    setFormData({
      name: "",
      phone: "",
      panCard: "",
      aadharCard: "",
      bankName: "",
      accountNumber: "",
      ifscCode: "",
    });
  };


  return (
    <div className="min-h-screen bg-[#0b0e11] text-white p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* KYC Status Banner */}
        <KYCStatusBanner />
        
        <div className="bg-[#1e2329] p-6 rounded-xl">
          <h2 className="text-2xl mb-4 text-yellow-400 font-semibold">
            Submit KYC
          </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            "name",
            "phone",
            "panCard",
            "aadharCard",
            "bankName",
            "accountNumber",
            "ifscCode",
          ].map((key) => (
            <div key={key}>
              <Label>{key}</Label>
              <Input
                name={key}
                value={(formData as any)[key]}
                onChange={handleChange}
                className="bg-[#2b3139] border-gray-600 text-white"
                required
              />
            </div>
          ))}


          <Button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold"
          >
            Submit KYC
          </Button>
        </form>
        </div>
      </div>
    </div>
  );
}
