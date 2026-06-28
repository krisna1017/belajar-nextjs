import Image from "next/image";
import Link from "next/link";
import { getAllPost } from "@/lib/api";
import PostList from "@/components/PostList";

export default async function Page() {
  const response = await getAllPost();
  const posts = Array.isArray(response) ? response : [response];

  return (
    <>
    <div className="main-heading">
      <h2>Daftar Tulisan</h2>
      <p className="subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet maxime rem fugiat. Sunt suscipit quod quo voluptatem corporis quibusdam alias.</p>
    </div>
    <PostList posts={posts}/>
    </>
  );
}
