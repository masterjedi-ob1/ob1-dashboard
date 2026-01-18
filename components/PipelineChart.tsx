
import React from 'react';

interface PipelineStage {
    stage: string;
    value: number;
    count: number;
    color: string;
}

interface PipelineChartProps {
    data: PipelineStage[];
}

export function PipelineChart({ data }: PipelineChartProps) {
    const totalValue = data.reduce((acc, curr) => acc + curr.value, 0);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Pipeline Distribution</h3>
            <div className="space-y-4">
                {data.map((item) => (
                    <div key={item.stage} className="space-y-1">
                        <div className="flex justify-between text-sm">
                            <span className="font-medium text-gray-700 dark:text-gray-300">{item.stage}</span>
                            <span className="text-gray-500">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.value)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-500"
                                    style={{ width: `${(item.value / totalValue) * 100}%`, backgroundColor: item.color }}
                                />
                            </div>
                            <span className="text-xs text-gray-400 w-8 text-right">{item.count}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
