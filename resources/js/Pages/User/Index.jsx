import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import GridTable from "../../Components/GridTable";
import AppLayout from "./../App/AppLayout";

export default function UserIndex({ users }) {
    const [filteredData, setFilteredData] = useState(users);

    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = users.filter((user) =>
            user.name.toLowerCase().includes(searchTerm)
        );
        setFilteredData(filtered);
    };

    const CustomButtonComponent = (props) => {
        return (
            <div className="flex gap-3 text-sm">
                <button onClick={() => router.get(route('user.show', {id:props.data.id})) }>View</button>
                <button onClick={() => router.get(route('user.edit', {id:props.data.id})) }>Edit</button>
            </div>
        );
    };
    const NameButtonComponent = (props) => {
        return (
            <div className="flex gap-3 text-sm">
                <a className="mt-2" href="#" onClick={() => router.get(route('user.edit', {id:props.data.id})) }>{props.data.name}</a>
            </div>
        );
    };
    const [colDefs, setColDefs] = useState([
        { field: "name", filter: true, cellRenderer: NameButtonComponent },
        { field: "role", filter: true, valueGetter: p => {
            // console.log(p);
            return    p.data.roles && p.data.roles.length>0 ? p.data.roles[0].name : ""
        }},
        { field: "email", filter: true },
        // { field: "active", filter: true },
        // { field: "phone", filter: true },
        // { field: "Action", cellRenderer: CustomButtonComponent },
    ]);

    return (
        <>
            <Head title="user" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">Users</h1>
                        <div className="flex gap-3">
                            <Input
                                type="text"
                                placeholder="Search by name"
                                onChange={handleSearch}
                                className="bg-white mb-4 max-w-64"
                            />
                            <div className="">
                            <Button
                                    onClick={()=>router.get(route("user.create"))}
                                    className="whitespace-nowrap"
                                >
                                    New user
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
