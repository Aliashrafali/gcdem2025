import { Input } from "@/Components/ui/input";
import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import GridTable from "../../Components/GridTable";
import AppLayout from "./../App/AppLayout";
import {Button} from "@/Components/ui/button";

export default function Student({ students }) {
    const [filteredData, setFilteredData] = useState(students);

    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = students.filter((student) =>
            student.name.toLowerCase().includes(searchTerm)
        );
        setFilteredData(filtered);
    };

    const CustomButtonComponent = (props) => {
        console.log()
        return (
            <div className="flex gap-3 text-sm">
                <button onClick={() => router.get(route('student.show', {id:props.data.id})) }>View</button>
                <button onClick={() => router.get(route('student.edit', {id:props.data.id})) }>Edit</button>
            </div>
        );
    };
    const NameButtonComponent = (props) => {
        return (
            <div className="flex gap-3 text-sm">
                <a className="mt-2" href="#" onClick={() => router.get(route('student.show', {id:props.data.id})) }>{props.data.name}</a>
            </div>
        );
    };

    const [colDefs, setColDefs] = useState([
        { field: "name", cellRenderer: NameButtonComponent,  filter: true },
        { field: "email", filter: true },
        { field: "phone", filter: true },
        { field: "address", filter: true },
        { field: "Action", cellRenderer: CustomButtonComponent },
    ]);
    return (
        <>
            <Head title="Student" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">Students</h1>
                        <div className="flex gap-3">
                            <Input
                                type="text"
                                placeholder="Search by name"
                                onChange={handleSearch}
                                className="bg-white mb-4 max-w-64"
                            />
                            <div className="mt-1">
                            <Button
                                    onClick={()=>router.get(route("student.create"))}
                                    className="whitespace-nowrap"
                                >
                                    New Student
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
