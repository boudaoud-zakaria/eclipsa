import ClientHandller from "@/view/clientHandller";
import React from "react";

// Use Next.js standard types
// import { PageProps } from "next/types";

// Keep your original props type


export default function Page({ params }: { params: { id: string } }) {
  return <ClientHandller id={params.id} />;
  // return(
  //   <div>data value : {params.id}</div>
  // )
}

