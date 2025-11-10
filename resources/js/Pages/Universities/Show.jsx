
import { Head } from "@inertiajs/react";
import AppLayout from "../App/AppLayout";

export default function UniversityShow({ university }) {
    if (!university) {
        university = {
            id: null,
            name: "",
            slug: "",
            country: "",
            email: "",
            phone: "",
        };
    }

    return (
        <>
            <Head title="University" />
            <AppLayout>
                <div className="container mx-auto p-4 screen-h">
                    <div className="flex justify-between gap-3">
                        <div className="flex-1">
                            <div>
                                <h1 className="text-2xl font-bold">
                                    {university.name}
                                </h1>
                                <div className="text-gray-500 text-sm ">
                                    <p className="p-0 m-0 hover:underline">
                                        <a href={"mailto:" + university.email}>
                                            {university.email}
                                        </a>
                                    </p>

                                    <p className="p-0 m-0 hover:underline">
                                        <a href={"tel:" + university.phone}>
                                            {university.phone}
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-200 rounded w-80"></div>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}