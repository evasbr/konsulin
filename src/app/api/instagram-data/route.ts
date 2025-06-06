import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  const filePath = path.join(process.cwd(), "src", "instagram.json");
  const jsonData = fs.readFileSync(filePath, "utf8");
  const jsonObject = JSON.parse(jsonData);
  const { data } = jsonObject;

  const {
    biography,
    bio_links,
    edge_followed_by,
    edge_follow,
    full_name,
    highlight_reel_count,
    id,
    is_business_account,
    is_professional_account,
    business_contact_method,
    business_email,
    business_phone_number,
    category_enum,
    category_name,
    is_private,
    is_verified,
    pinned_channels_list_count,
    profile_pic_url_hd,
    username,
    edge_owner_to_timeline_media,
  } = data;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const posts = edge_owner_to_timeline_media?.edges?.map(({ node }: any) => ({
    __typename: node.__typename,
    id: node.id,
    dimensions: node.dimensions,
    display_url: node.display_url,
    owner: node.owner,
    is_video: node.is_video,
    has_audio: node.has_audio,
    video_url: node.video_url,
    video_view_count: node.video_view_count,
    edge_media_to_caption: node.edge_media_to_caption,
    edge_media_to_comment: node.edge_media_to_comment,
    comments_disabled: node.comments_disabled,
    taken_at_timestamp: node.taken_at_timestamp,
    edge_liked_by: node.edge_liked_by,
    edge_media_preview_like: node.edge_media_preview_like,
    location: node.location,
    thumbnail_src: node.thumbnail_src,
    thumbnail_tall_src: node.thumbnail_tall_src,
    thumbnail_resources: node.thumbnail_resources,
    coauthor_producers: node.coauthor_producers,
    pinned_for_users: node.pinned_for_users,
    viewer_can_reshare: node.viewer_can_reshare,
    like_and_view_counts_disabled: node.like_and_view_counts_disabled,
    product_type: node.product_type,
    clips_music_attribution_info: node.clips_music_attribution_info,
  }));

  const instagramData = {
    biography,
    bio_links,
    edge_followed_by,
    edge_follow,
    full_name,
    highlight_reel_count,
    id,
    is_business_account,
    is_professional_account,
    business_contact_method,
    business_email,
    business_phone_number,
    category_enum,
    category_name,
    is_private,
    is_verified,
    pinned_channels_list_count,
    profile_pic_url_hd,
    username,
    posts,
  };

  return NextResponse.json(instagramData);
}
