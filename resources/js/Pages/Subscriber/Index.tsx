import { Head } from "@inertiajs/react";
import { useState } from "react";
import GridTable from "../../Components/GridTable";
import AppLayout from "../App/AppLayout";

export default function SubscriberIndex({ subscribers }) {
    const [filteredData, setFilteredData] = useState(subscribers);

    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = subscribers.filter((subscriber) =>
            subscriber.name.toLowerCase().includes(searchTerm)
        );
        setFilteredData(filtered);
    };

    const [colDefs, setColDefs] = useState([
        { field: "email", filter: true },
        { field: "created_at", filter: true },
    ]);

    return (
        <>
            <Head title="subscriber" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">Subscribers</h1>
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
