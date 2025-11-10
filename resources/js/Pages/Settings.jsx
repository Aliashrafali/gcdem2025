import { Button } from "@/Components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Head, useForm } from "@inertiajs/react";
import { Label } from "@radix-ui/react-label";
import AppLayout from "./App/AppLayout";
import FormBuilder from "@/Components/FormBuilder";
import ImageUploader from "../Components/ImageUploader";

export default function Settings({ setting }) {
    if (!setting) {
        setting = {
            id: "",
            org_name: "",
            org_email: "",
            org_phone: "",
            org_address: "",
            org_logo: "",
            org_favicon: "",
            org_fb: "",
            org_twitter: "",
            org_instagram: "",
            org_linkedin: "",
            org_youtube: "",
            org_github: "",
            footer_contacts: "",
            subscribe_mails: "",
            contacts_mails: "",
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
        id: setting.id,
        org_name: setting.org_name || "",
        org_email: setting.org_email || "",
        org_phone: setting.org_phone || "",
        org_address: setting.org_address || "",
        org_logo: setting.org_logo || "",
        org_favicon: setting.org_favicon || "",
        org_fb: setting.org_fb || "",
        org_twitter: setting.org_twitter || "",
        org_instagram: setting.org_instagram || "",
        org_linkedin: setting.org_linkedin || "",
        org_youtube: setting.org_youtube || "",
        org_github: setting.org_github || "",
        footer_contacts: setting.footer_contacts || "",
        subscribe_mails: setting.subscribe_mails || "",
        contacts_mails: setting.contacts_mails || "",
    });
    let fields = [
        { name: "org_name", label: "Name", value: data.org_name },
        { name: "org_email", label: "Email", value: data.org_email },
        { name: "org_phone", label: "Phone", value: data.org_phone },
        {
            name: "org_address",
            colspan: 3,
            type: "textarea",
            label: "Address",
            value: data.org_address,
        },
        {
            name: "org_logo",
            label: "Logo",
            type: "image",
            value: data.org_logo,
        },
        {
            name: "org_favicon",
            type: "image",
            label: "Favicon",
            value: data.org_favicon,
        },
        // { name: "org_fb", label: "Facebook", value: data.org_fb },
        // { name: "org_twitter", label: "Twitter", value: data.org_twitter },
        // { name: "org_instagram", label: "Instagram", value: data.org_instagram },
        // { name: "org_linkedin", label: "Linkedin", value: data.org_linkedin },
        // { name: "org_youtube", label: "Youtube", value: data.org_youtube },
        // { name: "org_github", label: "Github", value: data.org_github },
        {
            name: "footer_contacts",
            colspan: 3,
            type: "textarea",
            label: "Footer Contacts",
            value: data.footer_contacts,
        },
        {
            name: "subscribe_mails",
            colspan: 3,
            label: "Subscribe Mails",
            type: "textarea",
            value: data.subscribe_mails,
        },
        {
            name: "contacts_mails",
            colspan: 3,
            label: "Contacts Mails",
            type: "textarea",
            value: data.contacts_mails,
        },
    ];
    function submit(e) {
        e.preventDefault();
        post(route("settings.store"), {
            preserveScroll: true,
            onSuccess: () => {
                // toast.success("setting created successfully");
            },
        });
    }

    return (
        <>
            <Head title="setting" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h ">
                    <div className="flex justify-between gap-3 col-span-3">
                        <h1 className="text-2xl font-bold mb-4">Settings</h1>
                    </div>

                    <div className="h-full">
                        <form onSubmit={submit}>
                            <FormBuilder
                                fields={fields}
                                errors={errors}
                                setData={setData}
                            />
    <div className="my-4 w-1/3">
    <ImageUploader></ImageUploader>
    </div>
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
