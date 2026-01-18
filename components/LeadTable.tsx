
import React from 'react';

interface Lead {
    name: string;
    company: string;
    score: number;
    tier: string;
    status: string;
}

interface LeadTableProps {
    leads: Lead[];
}

export function LeadTable({ leads }: LeadTableProps) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent AI Assessments</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-gray-900/50">
                        <tr>
                            <th className="px-6 py-3">Lead</th>
                            <th className="px-6 py-3">Company</th>
                            <th className="px-6 py-3">AI Score</th>
                            <th className="px-6 py-3">Tier</th>
                            <th className="px-6 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leads.map((lead, idx) => (
                            <tr key={idx} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{lead.name}</td>
                                <td className="px-6 py-4 text-gray-500">{lead.company}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold
                    ${lead.score >= 80 ? 'bg-green-100 text-green-700' :
                                            lead.score >= 60 ? 'bg-blue-100 text-blue-700' :
                                                lead.score >= 40 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                        {lead.score}
                                    </span>
                                </td>
                                <td className="px-6 py-4 capitalize text-gray-600">{lead.tier}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                                        {lead.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
