import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Head, router, useForm } from "@inertiajs/react";
import { Label } from "@radix-ui/react-label";
import AppLayout from "../App/AppLayout";
import EmergencyContact from "./EmergencyContact";
import CommentBox from "../../Components/CommentBox";

export default function StudentShow({ student }) {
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
            put(route("student.update", [student.id]));
        }
    }

    return (
        <>
            <Head title="Student" />
            <AppLayout>
                <div className="container mx-auto p-1 screen-h">
                    <div className="flex justify-between gap-3">
                        <div className="flex-1">
                            <div>
                                <h1 className="text-2xl font-bold">
                                    {student.name}
                                </h1>
                                <div className="text-gray-500 text-sm ">
                                    <p className="p-0 m-0 hover:underline">
                                        <a href={"mailto:" + student.email}>
                                            {student.email}
                                        </a>
                                    </p>

                                    <p className="p-0 m-0 hover:underline">
                                        <a href={"tel:" + student.phone}>
                                            {student.phone}
                                        </a>
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4 mt-3">
                                <EmergencyContact student={student}></EmergencyContact>
                                <EmergencyContact></EmergencyContact>
                            </div>
                        </div>
                        <div className="w-[400px]">
                            <CommentBox></CommentBox>
                        </div>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
