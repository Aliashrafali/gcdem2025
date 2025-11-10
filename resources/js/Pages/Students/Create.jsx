import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Head, router, useForm } from "@inertiajs/react";
import { Label } from "@radix-ui/react-label";
import AppLayout from "./../App/AppLayout";

export default function StudentCreate({ student }) {
    if (!student) {
        student = {
            id: null,
            name: "",
            email: "",
            phone: "",
        };
    }
    const { data, setData, post, put, processing, errors } = useForm({
        id: student.id,
        name: student.name,
        email: student.email,
        phone: student.phone,
    });

    function submit(e) {
        e.preventDefault();
        // console.log(e);
        if (student.id == null) {
            post(route("student.store"), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success("Student created successfully");
                },
            });
        } else {
            put(route("student.update",  [student.id] ));
        }
    }

    return (
        <>
            <Head title="Student" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">
                            Create New Students
                        </h1>
                    </div>

                    <div className="h-full">
                        <form onSubmit={submit}>
                            <div className="space-y-2">
                                <div>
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
                                </div>
                                <div>
                                    <Label>Email</Label>
                                    <Input
                                        type="text"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                    />
                                    {errors.email && (
                                        <div className="error">
                                            {errors.email}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <Label>Phone Number</Label>
                                    <Input
                                        type="tel"
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData("phone", e.target.value)
                                        }
                                    />
                                    {errors.phone && (
                                        <div className="error">
                                            {errors.phone}
                                        </div>
                                    )}
                                </div>
                             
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
