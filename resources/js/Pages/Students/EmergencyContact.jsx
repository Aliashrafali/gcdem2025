import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { toast } from "@/hooks/use-toast";
import { useForm } from "@inertiajs/react";
import { Label } from "@radix-ui/react-label";
import { Edit } from "lucide-react";
import { useState } from "react";

export default function EmergencyContact({ student }) {
    let emergency = student && student.emergency || null;
    if (!emergency) {
        emergency = {
            name: "",
            relation: "",
            email: "",
            phone: "",
        };
    }
    const [edit, setEdit] = useState(false);

    const { data, setData, post, put, processing, errors } = useForm({
        name: emergency.name,
        relation: emergency.relation,
        email: emergency.email,
        phone: emergency.phone,
    });

    function submit(e) {
        e.preventDefault();
        console.log(data);
        if (student.id != null) {
            console.log(student);
            post(route("student.emergency", [student.id]), {
                preserveScroll: true,
                onSuccess: (response) => {
                    console.log(response);
                    // toast.success("Emergency contact has been updated");
                    // toast({description: "Emergency contact has been updated", variant: "success"});
                    setEdit(false);
                },
            });
        }
    }

    return (
        <>
            <div className="card group">
                <div className="flex justify-between items-center gap-3">
                    <h5>Emergency Contact</h5>
                    <div>
                        <Edit
                            size={16}
                            className="text-gray-400 transition opacity-0 group-hover:opacity-100 hover:text-gray-600 cursor-pointer"
                            onClick={() => setEdit(!edit)}
                        />
                    </div>
                </div>
                {edit ? (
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
                                    <div className="error">{errors.name}</div>
                                )}
                            </div>
                            <div>
                                <Label>Relation</Label>
                                <Input
                                    type="text"
                                    value={data.relation}
                                    onChange={(e) =>
                                        setData("relation", e.target.value)
                                    }
                                />
                                {errors.relation && (
                                    <div classrelation="error">{errors.relation}</div>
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
                                    <div className="error">{errors.email}</div>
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
                                    <div className="error">{errors.phone}</div>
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
                ) : (
                    <div>
                        <div>
                            <p className="text-xl font-bold mb-0 mt-4">{data.name}</p>
                            <div className="flex justify-between">
                                {data.relation && (
                                <p className="text-slate-400 font-sm">{data.relation ? "Relation : " + data.relation : ""}</p>
                                )}
                                <div className="flex gap-3">
                                    {
                                        data.email && (
                                    <p>
                                        <a href={"mailto:"+data.email}>{data.email}</a>
                                    </p>
                                )}
                                {
                                        data.email && data.phone &&  (
                                    <p>.</p>
                                        )}
                                       
                                    <p>
                                    <a href={"tel:"+data.phone}>{data.phone}</a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
