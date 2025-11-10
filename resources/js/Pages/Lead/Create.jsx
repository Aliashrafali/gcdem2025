
import { Button } from "@/Components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Head, useForm } from "@inertiajs/react";
import { Label } from "@radix-ui/react-label";
import AppLayout from "../App/AppLayout";
import FormBuilder from "@/Components/FormBuilder";

export default function LeadCreate({ lead, statuses, types, sources }) {
    if (!lead) {
        lead = {
            id: "",
            name: "",
            email: "",
            phone: "",
            message: "",
            status: "",
            source: "",
            type: "",
            active: true,
        };
    }
    const {
        data,
        setData,
        post,
        put,
        delete: destroy,
        processing,
        errors,
    } = useForm({
        id: lead.id,
        name: lead.name,
        email: lead.email || "",
        phone: lead.phone || "",
        message: lead.message || "",
        status: lead.status || "",
        source: lead.source || "",
        type: lead.type || "",

        active: lead.active == 1 ? true : false,
    });
    console.log("data.active = ", data.active);
    let fields = [
        { name: "name", label: "Name", value: data.name },
        { name: "email", label: "Email", value: data.email },
        { name: "phone", label: "Phone", value: data.phone },
        {
            name: "message",
            label: "Message",
            value: data.message,
            type: "textarea",
            colspan: 3,
        },
        { name: "status", label: "Status", type:"select", options:statuses, value: data.status },
        { name: "source", label: "Source", type:"select", options:sources, value: data.source },
        { name: "type", label: "Type", type:"select", options:types, value: data.type },
        { name: "active", label: "Active", value: data.active, type:"switch"},
    ];
    function submit(e) {
        e.preventDefault();
        console.log("lead.id = ", lead.id);
        if (lead.id == null || lead.id == "") {
            post(route("lead.store"), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success("lead created successfully");
                },
            });
        } else {
            put(route("lead.update", [lead.id]));
        }
    }
    function handleDelete() {
        if (confirm("Are you sure you want to delete this lead?")) {
            destroy(route("lead.destroy", [lead.id]), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success("lead deleted successfully");
                },
            });
        }
    }
    return (
        <>
            <Head title="lead" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h ">
                    <div className="flex justify-between gap-3 col-span-3">
                        <h1 className="text-2xl font-bold mb-4">
                            {lead.id ? "Edit lead" : "Create New lead"}
                        </h1>
                    </div>

                    <div className="h-full">
                        <form onSubmit={submit}>
                            <FormBuilder
                                fields={fields}
                                errors={errors}
                                setData={setData}
                            />
                            

                            <div className="flex justify-between gap-3 mt-3">
                                <Button
                                    type="submit"
                                    className="btn-primary"
                                    disabled={processing}
                                >
                                    Save
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
