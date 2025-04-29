import ClientHandller from "@/view/clientHandller";
import React from "react";

export default function page({ params }: { params: { id: string } }) {

    return <ClientHandller id={params.id}  />
}
