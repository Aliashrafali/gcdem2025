import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Head, useForm } from "@inertiajs/react";
import { Label } from "@radix-ui/react-label";
import AppLayout from "../App/AppLayout";
import Switch from "@/Components/switch";

export default function CourseCreate({ course }) {
    if (!course) {
        course = {
            id: "",
            name: "",
            description: "",
            university_id: "",
            intake: "",
            year: "",
            start_date: "",
            end_date: "",
            level: "",
            duration: "",
            field_id: "",
            language: "",
            requirement: "",
            fees: "",
            active: true,
            created_by: "",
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
        id: course.id,
        name: course.name,
        description: course.description || "",
        university_id: course.university_id || "",
        intake: course.intake || "",
        year: course.year || "",
        start_date: course.start_date || "",
        end_date: course.end_date || "",
        level: course.level || "",
        duration: course.duration || "",
        field_id: course.field_id || "",
        language: course.language || "",
        requirement: course.requirement || "",
        fees: course.fees || "",
        active: course.active == 1 ? true : false,
    });
    let fields = [
        { name: "name", label: "Name", value: data.name },
        { name: "description", label: "Description", value: data.description },
        { name: "university_id", label: "University ID", value: data.university_id },
        { name: "intake", label: "Intake", value: data.intake },
        { name: "year", label: "Year", value: data.year },
        { name: "start_date", label: "Start Date", value: data.start_date },
        { name: "end_date", label: "End Date", value: data.end_date },
        { name: "level", label: "Level", value: data.level },
        { name: "duration", label: "Duration", value: data.duration },
        { name: "field_id", label: "Field ID", value: data.field_id },
        { name: "language", label: "Language", value: data.language },
        { name: "requirement", label: "Requirement", value: data.requirement },
        { name: "fees", label: "Fees", value: data.fees },
    ];
    function submit(e) {
        e.preventDefault();
        if (course.id == null || course.id == "") {
            post(route("course.store"), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success("course created successfully");
                },
            });
        } else {
            put(route("course.update", [course.id]));
        }
    }
    function handleDelete() {
        if (confirm("Are you sure you want to delete this course?")) {
            destroy(route("course.destroy", [course.id]), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success("course deleted successfully");
                },
            });
        }
    }
    return (
        <>
            <Head title="course" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">
                            {course.id
                                ? "Edit course"
                                : "Create New course"}
                        </h1>
                    </div>

                    <div className="h-full">
                        <form onSubmit={submit}>
                            <div className="space-y-2">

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
                                           
                                            <Switch
                                                value={data.active}
                                                onChange={(e) => {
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
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
