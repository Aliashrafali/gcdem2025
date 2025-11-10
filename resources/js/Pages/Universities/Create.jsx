import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Head, router, useForm } from "@inertiajs/react";
import { Label } from "@radix-ui/react-label";
import AppLayout from "./../App/AppLayout";
// import { Switch } from "@/Components/ui/switch";
import { Check } from "lucide-react";
// import { Checkbox } from "@/Components/ui/checkbox";
import Switch from "@/Components/switch";

export default function UniversityCreate({ university }) {
    if (!university) {
        university = {
            id: "",
            name: "",
            slug: "",
            country: "",
            website: "",
            state: "",
            city: "",
            provience: "",
            street: "",
            zip: "",
            email: "",
            phone: "",
            active: false,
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
        id: university.id,
        name: university.name,
        slug: university.slug || "",
        country: university.country || "",
        website: university.website || "",
        state: university.state || "",
        city: university.city || "",
        provience: university.provience || "",
        street: university.street || "",
        zip: university.zip || "",
        email: university.email || "",
        phone: university.phone || "",
        active: university.active == 1 ? true : false,
    });
    let fields = [
        { name: "name", label: "Name", value: data.name },
        { name: "country", label: "Country", value: data.country },
        { name: "website", label: "Website", value: data.website },
        { name: "state", label: "State", value: data.state },
        { name: "city", label: "City", value: data.city },
        { name: "provience", label: "Provience", value: data.provience },
        { name: "street", label: "Street", value: data.street },
        { name: "zip", label: "Zip", value: data.zip },
        { name: "email", label: "Email", value: data.email },
        { name: "phone", label: "Phone", value: data.phone },
    ];
    function submit(e) {
        e.preventDefault();
        if (university.id == null) {
            post(route("university.store"), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success("University created successfully");
                },
            });
        } else {
            put(route("university.update", [university.id]));
        }
    }
    function handleDelete() {
        if (confirm("Are you sure you want to delete this university?")) {
            destroy(route("university.destroy", [university.id]), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success("University deleted successfully");
                },
            });
        }
    }
    return (
        <>
            <Head title="University" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">
                            {university.id
                                ? "Edit University"
                                : "Create New University"}
                        </h1>
                    </div>

                    <div className="h-full">
                        <form onSubmit={submit}>
                            <div className="space-y-2">
                                {/* <div>
                                    <Label>Name</Label>
                                    <Input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
                                    />
                                    {errors.name && (
                                        <div className="error">
                                            {errors.name}
                                        </div>
                                    )}
                                </div> */}
                                <div className="grid grid-cols-3 gap-3">
                                    {fields &&
                                        fields.map((field, index) => (
                                            <div key={index}>
                                                <Label className="capitailze">
                                                    {field.label}
                                                </Label>
                                                <Input
                                                    type="text"
                                                    value={field.value}
                                                    onChange={(e) => {
                                                        console.log(
                                                            field.name,
                                                            e.target.value
                                                        );
                                                        setData(
                                                            field.name,
                                                            e.target.value
                                                        );
                                                    }}
                                                />
                                                {errors[field.name] && (
                                                    <div className="error">
                                                        {errors[field.name]}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    <div>
                                        <Label>&nbsp;</Label>
                                        <div className="flex items-center space-x-2 mt-2">
                                            {/* <Switch
                                                id="airplane-mode"
                                                
                                            /> */}
                                            <Switch
                                                value={data.active}
                                                onChange={(e) =>
                                                {
                                                    console.log(e);
                                                    setData("active", e);
                                                }
                                            }
                                            />
                                            <Label htmlFor="airplane-mode">
                                                Active
                                            </Label>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <Button
                                        type="submit"
                                        className="btn-primary"
                                        disabled={processing}
                                    >
                                        Save
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        onClick={handleDelete}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        </form>
                        {/* {JSON.stringify(data.active)} */}
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
