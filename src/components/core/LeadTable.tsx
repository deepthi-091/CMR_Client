"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { Lead } from "@/types/lead.types";
import { deleteLead } from "@/services/contactService";
import { useSnackbar } from "@/components/core/Snackbar";

interface Props {
  data: Lead[];
  onRefresh: () => void;
}

export default function LeadTable({ data, onRefresh }: Props) {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();

  const handleDelete = async (id: string) => {
    try {
      await deleteLead(id);
      onRefresh();
      showSnackbar("Lead deleted successfully ✅", "success");
    } catch {
      showSnackbar("Failed to delete lead ❌", "error");
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-left font-semibold">Company</th>
            <th className="px-6 py-4 text-left font-semibold">Email</th>
            <th className="px-6 py-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 && (
            <tr>
              <td colSpan={3} className="px-6 py-8 text-center text-gray-500">
                No leads found
              </td>
            </tr>
          )}

          {data.map((lead) => (
            <tr
              key={lead.id}
              className="border-b border-gray-100 hover:bg-gray-50"
            >
              <td className="px-6 py-4 font-medium">{lead.companyName}</td>
              <td className="px-6 py-4 text-gray-600">{lead.email}</td>

              <td className="px-6 py-4">
                <div className="flex justify-end gap-2">
                  <button onClick={() => router.push(`/leads/view/${lead.id}`)}>
                    <Eye className="w-4 h-4" />
                  </button>

                  <button onClick={() => router.push(`/leads/edit/${lead.id}`)}>
                    <Pencil className="w-4 h-4" />
                  </button>

                  <button onClick={() => handleDelete(lead.id!)}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}