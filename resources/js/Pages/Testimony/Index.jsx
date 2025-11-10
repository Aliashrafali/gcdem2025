import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import GridTable from "../../Components/GridTable";
import AppLayout from "../App/AppLayout";
import ActiveComponent from "../../Components/ActiveComponent";

export default function TestimonyIndex({ testimonies }) {
    const [filteredData, setFilteredData] = useState(testimonies);

    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = testimonies.filter((testimony) =>
            testimony.name.toLowerCase().includes(searchTerm)
        );
        setFilteredData(filtered);
    };

    const NameButtonComponent = (props) => {
        return (
            <div className="flex gap-3 text-sm">
                <a className="mt-2" href="#" onClick={() => router.get(route('testimony.edit', {id:props.data.id})) }>{props.data.name}</a>
            </div>
        );
    };
    const [colDefs, setColDefs] = useState([
        { field: "name", filter: true, cellRenderer: NameButtonComponent },
        { field: "content", filter: true },
        { field: "image", filter: true },
        { field: "url", filter: true },
        { field: "tagline", filter: true },
        { field: "status", filter: true },
        { field: "source", filter: true },
        { field: "active", filter: true, cellRenderer: ActiveComponent },
    ]);

    return (
        <>
            <Head title="testimony" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">Testimonies</h1>
                        <div className="flex gap-3">
                            <Input
                                type="text"
                                placeholder="Search by name"
                                onChange={handleSearch}
                                className="bg-white mb-4 max-w-64"
                            />
                            <div className="">
                            <Button
                                    onClick={()=>router.get(route("testimony.create"))}
                                    className="whitespace-nowrap"
                                >
                                    New Testimony
                                </Button>
                            </div>
                        </div>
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
