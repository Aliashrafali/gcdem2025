import { Head } from "@inertiajs/react";
import { useState } from "react";
import GridTable from "../../Components/GridTable";
import AppLayout from "../App/AppLayout";
import { PieChartCard } from "./PieChartCard";
import { UserChart } from "./UserChart";
import { MonthChart } from "./MonthChart";

export default function TrakerIndex({ trackers , data}) {
    const [filteredData, setFilteredData] = useState(trackers.map(tracker => ({
        ...tracker,
        created_at: new Date(tracker.created_at).toLocaleDateString()
    })));

    const [colDefs, setColDefs] = useState([
        { field: "browser", filter: true },
        { field: "operating_system", filter: true },
        { field: "ip_address", filter: true },
        { field: "country", filter: true },
        { field: "device", filter: true },
        { field: "device_model", filter: true },
        { field: "created_at", filter: "agDateColumnFilter", filterParams: { comparator: dateComparator } },
        { field: "title", filter: true },
        { field: "page", filter: true },
    ]);

    function dateComparator(filterLocalDateAtMidnight, cellValue) {
        const cellDate = new Date(cellValue);
        if (filterLocalDateAtMidnight.getTime() === cellDate.getTime()) {
            return 0;
        }
        if (cellDate < filterLocalDateAtMidnight) {
            return -1;
        }
        if (cellDate > filterLocalDateAtMidnight) {
            return 1;
        }
    }

    const chartData = [
        { browser: "chrome", visitors: 275, fill:"hsl(var(--chart-1))"},
        { browser: "safari", visitors: 200, fill: "hsl(var(--chart-2))" },
        { browser: "firefox", visitors: 287, fill: "hsl(var(--chart-3))" },
        { browser: "edge", visitors: 173, fill: "hsl(var(--chart-4))" },
        { browser: "other", visitors: 190, fill:"hsl(var(--chart-5))" },
      ]

    return (
        <>
            <Head title="tracker" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">Trackers</h1>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-5 pb-5">
                    <UserChart></UserChart>
                    <MonthChart></MonthChart>
                    <PieChartCard
                    chartData={chartData} 
                    title="User by Browser" 
                    description="January - June 2024" 
                    footerText="Trending up by 5.2% this month" 
                    dataKey="visitors" 
                    nameKey="browser" 
                    ></PieChartCard>
                    </div>


                    <div className="h-full">
                        <GridTable
                            columnDefs={colDefs}
                            rowData={filteredData}
                        ></GridTable>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
