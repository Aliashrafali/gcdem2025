import Switch from "@/Components/switch";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from "@/Components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Head, useForm } from "@inertiajs/react";
import { Label } from "@radix-ui/react-label";
import AppLayout from "./../App/AppLayout";

export default function UserCreate({ user, roles }) {
    if (!user) {
        user = {
            id: "",
            name: "",
            email: "",
            password: "",
            roles: [],
            active: false,
        };
    }
    // console.log(user);
    const {
        data,
        setData,
        post,
        put,
        delete: destroy,
        processing,
        errors,
    } = useForm({
        id: user.id,
        name: user.name,
        email: user.email || "",
        password: "",
        roles: user.roles || [],
        role_id: user.roles.length > 0 ? user.roles[0].name : "",
        active: user.active == 1 ? true : false,
    });
    let fields = [
        { name: "name", label: "Name", value: data.name },
        { name: "email", label: "Email", value: data.email },
        {
            name: "role_id",
            label: "Role",
            value: data.role_id,
            type: "select",
            options: roles,
        },
        {
            name: "password",
            label: "Password",
            type: "password",
            value: data.password,
        },
        // { name: "gender", label: "Gender", type: "radio", options: ["Male", "Female"], value: data.gender },
        // { name: "subscribe", label: "Subscribe", type: "checkbox", value: data.subscribe },
        // { name: "profile_picture", label: "Profile Picture", type: "image", value: data.profile_picture },
    ];
    function submit(e) {
        e.preventDefault();
        if (user.id == "" || user.id == null) {
            post(route("user.store"), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success("user created successfully");
                },
            });
        } else {
            put(route("user.update", [user.id]));
        }
    }
    function handleDelete() {
        if (confirm("Are you sure you want to delete this user?")) {
            destroy(route("user.destroy", [user.id]), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success("user deleted successfully");
                },
            });
        }
    }
    return (
        <>
            <Head title="user" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <h1 className="text-2xl font-bold mb-4">
                            {user.id ? "Edit user" : "Create New user"}
                        </h1>
                    </div>

                    <div className="h-full">
                        <form onSubmit={submit}>
                            <div className="">
                                <div className="grid grid-cols-3 gap-3">
                                    {fields &&
                                        fields.map((field, index) => (
                                            <div key={index}>
                                                {field.type === "select" ? (
                                                    <>
                                                        <Label className="capitalize">
                                                            {field.label}
                                                        </Label>
                                                        <Select
                                                            value={field.value}
                                                            onValueChange={(
                                                                value
                                                            ) =>
                                                                setData(
                                                                    field.name,
                                                                    value
                                                                )
                                                            }
                                                        >
                                                            <SelectTrigger className="capitalize">
                                                                {field.options.find(
                                                                    (option) =>
                                                                        option.name ===
                                                                        field.value
                                                                )?.name ||
                                                                    "Select Role"}
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                {field.options.map(
                                                                    (
                                                                        option
                                                                    ) => (
                                                                        <SelectItem
                                                                            key={
                                                                                option.name
                                                                            }
                                                                            value={
                                                                                option.name
                                                                            }
                                                                            className="capitalize"
                                                                        >
                                                                            {
                                                                                option.name
                                                                            }
                                                                        </SelectItem>
                                                                    )
                                                                )}
                                                            </SelectContent>
                                                        </Select>
                                                        {errors[field.name] && (
                                                            <div className="error">
                                                                {
                                                                    errors[
                                                                        field
                                                                            .name
                                                                    ]
                                                                }
                                                            </div>
                                                        )}
                                                    </>
                                                ) : field.type === "radio" ? (
                                                    <>
                                                        <Label className="capitalize">
                                                            {field.label}
                                                        </Label>
                                                        {field.options.map(
                                                            (option, idx) => (
                                                                <div key={idx}>
                                                                    <input
                                                                        type="radio"
                                                                        name={
                                                                            field.name
                                                                        }
                                                                        value={
                                                                            option
                                                                        }
                                                                        checked={
                                                                            field.value ===
                                                                            option
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            setData(
                                                                                field.name,
                                                                                e
                                                                                    .target
                                                                                    .value
                                                                            )
                                                                        }
                                                                    />
                                                                    <Label>
                                                                        {option}
                                                                    </Label>
                                                                </div>
                                                            )
                                                        )}
                                                        {errors[field.name] && (
                                                            <div className="error">
                                                                {
                                                                    errors[
                                                                        field
                                                                            .name
                                                                    ]
                                                                }
                                                            </div>
                                                        )}
                                                    </>
                                                ) : field.type ===
                                                  "checkbox" ? (
                                                    <>
                                                        <Label className="capitalize">
                                                            {field.label}
                                                        </Label>
                                                        <input
                                                            type="checkbox"
                                                            checked={
                                                                field.value
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    field.name,
                                                                    e.target
                                                                        .checked
                                                                )
                                                            }
                                                        />
                                                        {errors[field.name] && (
                                                            <div className="error">
                                                                {
                                                                    errors[
                                                                        field
                                                                            .name
                                                                    ]
                                                                }
                                                            </div>
                                                        )}
                                                    </>
                                                ) : field.type ===
                                                  "password" ? (
                                                    <>
                                                        <Label className="capitalize">
                                                            {field.label}
                                                        </Label>
                                                        <Input
                                                            type="password"
                                                            value={field.value}
                                                            onChange={(e) =>
                                                                setData(
                                                                    field.name,
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors[field.name] && (
                                                            <div className="error">
                                                                {
                                                                    errors[
                                                                        field
                                                                            .name
                                                                    ]
                                                                }
                                                            </div>
                                                        )}
                                                    </>
                                                ) : field.type === "image" ? (
                                                    <>
                                                        <Label className="capitalize">
                                                            {field.label}
                                                        </Label>
                                                        <Input
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={(e) =>
                                                                setData(
                                                                    field.name,
                                                                    e.target
                                                                        .files[0]
                                                                )
                                                            }
                                                        />
                                                        {errors[field.name] && (
                                                            <div className="error">
                                                                {
                                                                    errors[
                                                                        field
                                                                            .name
                                                                    ]
                                                                }
                                                            </div>
                                                        )}
                                                    </>
                                                ) : (
                                                    <>
                                                        <Label className="capitalize">
                                                            {field.label}
                                                        </Label>
                                                        <Input
                                                            type="text"
                                                            value={field.value}
                                                            onChange={(e) =>
                                                                setData(
                                                                    field.name,
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors[field.name] && (
                                                            <div className="error">
                                                                {
                                                                    errors[
                                                                        field
                                                                            .name
                                                                    ]
                                                                }
                                                            </div>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        ))}
                                </div>
                                {/* <div className="mb-3">
                                    <Label>&nbsp;</Label>
                                    <div className="flex items-center space-x-2 mt-2">
                                        <Switch
                                            value={data.active}
                                            onChange={(e) => {
                                                setData("active", e);
                                            }}
                                        />
                                        <Label htmlFor="airplane-mode">
                                            Active
                                        </Label>
                                    </div>
                                </div> */}
                            </div>
                            <div className="flex justify-between gap-3 mt-3">
                                <Button
                                    type="submit"
                                    className="btn-primary"
                                    disabled={processing}
                                >
                                    Save
                                </Button>
                                {/* <Button
                                    variant="destructive"
                                    onClick={handleDelete}
                                >
                                    Delete
                                </Button> */}
                            </div>
                        </form>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}
