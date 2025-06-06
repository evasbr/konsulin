import Image from "next/image";
import instagramData from "@/instagram-data";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, ThumbsUp, UsersRound } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AccountPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-10">Instagram Dashboard</h1>

      <div className="flex gap-5 items-center mb-10">
        <div className="w-14 h-14 relative">
          <Image
            className="aspect-square object-cover rounded-full border"
            alt="profile photo"
            src="/profile-pic.png"
            fill
          />
        </div>
        <div>
          <p className="font-bold text-xl">@{instagramData.username}</p>
          <p>{instagramData.biography}</p>
        </div>
      </div>

      <div className="flex flex-col gap-5 w-full">
        <div className="grid grid-cols-3 gap-4">
          {/* Followers */}
          <Card>
            <CardHeader>
              <CardTitle className="font-bold">Total followers</CardTitle>
              <CardAction>
                <Button size={"icon"}>
                  <UsersRound />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <h4 className="text-2xl font-black">
                {instagramData.edge_followed_by.count}
              </h4>
              <p className="text-gray-500">+0% dari bulan lalu</p>
            </CardContent>
          </Card>

          {/* Likes */}
          <Card>
            <CardHeader>
              <CardTitle className="font-bold">Total disukai</CardTitle>
              <CardAction>
                <Button size={"icon"}>
                  <ThumbsUp />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <h4 className="text-2xl font-black">
                {instagramData.posts[0].edge_liked_by.count}
              </h4>
              <p className="text-gray-500">+1% dari bulan lalu</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-bold">Total komentar</CardTitle>
              <CardAction>
                <Button size={"icon"}>
                  <MessageCircle />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <h4 className="text-2xl font-black">
                {instagramData.posts[0].edge_media_to_comment.count}
              </h4>
              <p className="text-gray-500">+0% dari bulan lalu</p>
            </CardContent>
          </Card>
        </div>

        <div className="">
          <Card>
            <CardHeader>
              <CardTitle className="font-bold">Postinganmu</CardTitle>
              <CardAction>
                <Button size={"icon"}>
                  <UsersRound />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="">Id</TableHead>
                    <TableHead className="w-[150px] truncate whitespace-nowrap overflow-hidden">
                      URL
                    </TableHead>
                    {/* <TableHead>View count</TableHead> */}
                    <TableHead className="truncate whitespace-nowrap overflow-hidden">
                      Caption
                    </TableHead>
                    <TableHead className="truncate whitespace-nowrap overflow-hidden">
                      Comment
                    </TableHead>
                    {/* <TableHead>Waktu</TableHead> */}
                    <TableHead>Like</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    instagramData.posts.map((data: any, index: number) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{data.id}</TableCell>
                        <TableCell className="break-all whitespace-normal">
                          <a
                            className="text-blue-500 underline"
                            href="{data.display_url}"
                          >
                            Link thumbnail
                          </a>
                        </TableCell>
                        {/* <TableCell>{data.video_view_count.count}</TableCell> */}
                        <TableCell className="break-words whitespace-normal">
                          {data.edge_media_to_caption.edges[0].node.text}
                        </TableCell>
                        <TableCell className="break-words whitespace-normal">
                          {data.edge_media_to_comment.count}
                        </TableCell>
                        {/* <TableCell className="break-words whitespace-normal">
                          {data.taken_at_timestamp.count}
                        </TableCell> */}
                        <TableCell className="break-words whitespace-normal">
                          {data.edge_liked_by.count}
                        </TableCell>
                      </TableRow>
                    ))
                  }
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
