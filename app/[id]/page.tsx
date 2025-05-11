import ClientHandller from "@/view/clientHandller";
import { type Metadata } from "next";
import React from "react";

// Use Next.js standard types
// import { PageProps } from "next/types";

// Keep your original props type
type Props = {
  params: {
    id: string;
  };
};

export default function Page({ params }: Props) {
  return <ClientHandller id={params.id} />;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: `Client ${params.id}`,
  };
}