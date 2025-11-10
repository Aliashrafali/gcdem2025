import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Head, router, useForm } from "@inertiajs/react";
import { useState } from "react";
import GridTable from "../../Components/GridTable";

import AppLayout from "../App/AppLayout";

const Index = ({ blogs }) => {
    const { data, setData, delete: destroy, errors } = useForm({});
    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this blog?")) {
            destroy(`/admin/blog/${id}`);
        }
    };

    const [filteredData, setFilteredData] = useState(blogs);
    console.log("blogs = ", blogs[0]);
    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = blogs.filter((blog) =>
            blog.title.toLowerCase().includes(searchTerm)
        );
        setFilteredData(filtered);
    };

    const NameButtonComponent = (props) => {
        return (
            <div className="flex gap-3 text-sm">
                <a
                    className="mt-2"
                    href="#"
                    onClick={() =>
                        router.get(route("blog.edit", { id: props.data.id }))
                    }
                >
                    {props.data.title}
                </a>
            </div>
        );
    };
    const LinkButtonComponent = (props) => {
        return (
            <div className="flex gap-3 text-sm">
                <a
                    className="mt-2"
                    href="#"
                    onClick={() =>
                        router.get(
                            route("blog.view", { slug: props.data.slug })
                        )
                    }
                >
                    {props.data.type}
                </a>
            </div>
        );
    };
    const [colDefs, setColDefs] = useState([
        { field: "id" },
        { field: "title", filter: true, cellRenderer: NameButtonComponent },
        { field: "type", filter: true, cellRenderer: LinkButtonComponent },
        { field: "created_at", filter: true },
        // { field: "type", filter: true },
    ]);

    return (
        <>
            <Head title="blog" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">Blogs</h1>
                        <div className="flex gap-3">
                            <Input
                                type="text"
                                placeholder="Search by name"
                                onChange={handleSearch}
                                className="bg-white mb-4 max-w-64"
                            />
                            <div className="">
                                <Button
                                    onClick={() =>
                                        router.get(route("blog.create"))
                                    }
                                    className="whitespace-nowrap"
                                >
                                    New blog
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
};

export default Index;
