
'use client'

import { useEffect, useState } from 'react'
import { KPICard } from '@/components/KPICard'
import { PipelineChart } from '@/components/PipelineChart'
import { LeadTable } from '@/components/LeadTable'
import {
    LayoutDashboard,
    Users,
    DollarSign,
    TrendingUp,
    Activity,
    Calendar
} from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function Dashboard() {
    const [stats, setStats] = useState({
        totalPipeline: 0,
        conversionRate: 0,
        activeProjects: 0,
        avgAiScore: 0
    })
    const [leads, setLeads] = useState<any[]>([])
    const [pipelineData, setPipelineData] = useState<any[]>([])

    useEffect(() => {
        async function fetchData() {
            // Fetch Audity Assessments (mock for now if table empty)
            const { data: assessments } = await supabase
                .from('audity_assessments')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(5)

            if (assessments) {
                setLeads(assessments.map(a => ({
                    name: `${a.first_name} ${a.last_name}`,
                    company: a.company_name,
                    score: a.score,
                    tier: a.score_tier,
                    status: a.synced_to_leadconnector ? 'Synced' : 'Pending'
                })))

                // Simple calc for stats
                const avgScore = assessments.reduce((acc, curr) => acc + (curr.score || 0), 0) / (assessments.length || 1)
                setStats(prev => ({ ...prev, avgAiScore: Math.round(avgScore) }))
            }

            // Fetch Pipeline Data (from leads_opportunities)
            const { data: opportunities } = await supabase
                .from('leads_opportunities')
                .select('opportunity_stage, potential_value')

            if (opportunities) {
                const stageMap: Record<string, number> = {}
                let totalValue = 0

                opportunities.forEach(opp => {
                    const val = Number(opp.potential_value) || 0
                    stageMap[opp.opportunity_stage] = (stageMap[opp.opportunity_stage] || 0) + val
                    totalValue += val
                })

                const chartData = Object.entries(stageMap).map(([stage, value], idx) => ({
                    stage,
                    value,
                    count: opportunities.filter(o => o.opportunity_stage === stage).length,
                    color: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5]
                }))

                setPipelineData(chartData)
                setStats(prev => ({ ...prev, totalPipeline: totalValue }))
            }
        }

        fetchData()
    }, [])

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans">
            {/* Sidebar (Simplified) */}
            <aside className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 hidden md:block z-10">
                <div className="p-6">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        OB.1 Hub
                    </h1>
                </div>
                <nav className="mt-6 px-4 space-y-2">
                    <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
                    <NavItem icon={<Users size={20} />} label="Leads & CRM" />
                    <NavItem icon={<Activity size={20} />} label="Operations" />
                    <NavItem icon={<Calendar size={20} />} label="Schedule" />
                </nav>
            </aside>

            {/* Main Content */}
            <main className="md:ml-64 p-8">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Operations Overview</h2>
                        <p className="text-gray-500 mt-1">Real-time insights from across the ecosystem</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                            Refresh Data
                        </button>
                        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 shadow-md"></div>
                    </div>
                </header>

                {/* KPI Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <KPICard
                        title="Pipeline Value"
                        value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(stats.totalPipeline)}
                        change="+12.5%"
                        trend="up"
                        icon={<DollarSign size={24} />}
                    />
                    <KPICard
                        title="Conversion Rate"
                        value={`${stats.conversionRate}%`}
                        change="+3.2%"
                        trend="up"
                        icon={<TrendingUp size={24} />}
                    />
                    <KPICard
                        title="Avg AI Readiness"
                        value={stats.avgAiScore}
                        change="-2 pts"
                        trend="down"
                        icon={<Activity size={24} />}
                    />
                    <KPICard
                        title="Active Projects"
                        value={stats.activeProjects}
                        change="0"
                        trend="neutral"
                        icon={<Users size={24} />}
                    />
                </div>

                {/* Charts & Tables */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <LeadTable leads={leads} />
                    </div>
                    <div className="lg:col-span-1">
                        <PipelineChart data={pipelineData} />

                        {/* AI Insight Card (Mock) */}
                        <div className="mt-8 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl p-6 text-white shadow-lg">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-white/20 rounded-lg">
                                    <Activity size={20} className="text-white" />
                                </div>
                                <h3 className="font-semibold">AI Chief Officer Insight</h3>
                            </div>
                            <p className="text-indigo-100 text-sm leading-relaxed">
                                &quot;Pipeline velocity has increased by 15% this week. The &apos;Acme Corp&apos; deal is showing high intent signals based on recent email sentiment. Recommend scheduling a closing call.&quot;
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <a href="#" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
      ${active
                ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}>
            {icon}
            {label}
        </a>
    )
}
