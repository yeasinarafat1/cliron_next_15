import { defineQuery } from "next-sanity";

export const AUTHOR_BY_GOOGLE_ID_QUERY = defineQuery(`
*[_type == "user" && id == $id][0]{
    _id,
    id,
    name,
    username,
    email,
    image,
}
`);
export const AUTHOR_BY_GOOGLE_EMAIL_QUERY = defineQuery(`
*[_type == "user" && email == $email][0]{
    _id,
    id,
    name,
    email,
    image,
    country,
    phonenumber,
    secendery_email,
   
}
`);

export const AUTHOR_BY_ID_QUERY = defineQuery(`
*[_type == "user" && _id == $id][0]{
    _id,
    id,
    name,
    username,
    email,
    image,
    bio
}
`);
export const GET_ADDRESS_BY_AUTHOR_AND_TYPE = defineQuery(`
*[_type == "address" && author._ref == $id && type == $type][0]{
    _id,
    Address,
    type,
    country,
    Company_Name,
    states,
    city,
    zipcode,
    email,
    phonenumber,
    name
    
}
`);
export const GET_ALL_CARD_BY_AUTHOR_ID = defineQuery(`
*[_type == "card" && author._ref == $id]{
    _id,
    name,
    number,
    expiry,
    cvc,
}
`);
export const GET_PROFILE_PIC_URL_BY_EMAIL = defineQuery(`
  *[_type == "user" && email == $email][0] {
    _id,
    image
  }
`);
export const GET_PRODUCT_DETAILS_BY_ID = defineQuery(`
*[_type == "product" && _id == $id][0] {
  _createdAt,
  _id,
  _rev,
  _type,
  _updatedAt,
  brand,
  category->{
    _id,
    title
  },
  description,
  images[]{
    _key,
    "imageUrl": asset->url
  },
  isFeatured,
  price,
  ratings[]{
    _key,
    rating,
    "reviewer": reviewerId->name
  },
  salePrice,
  slug,
  specifications,
  stockQuantity,
  subtitle,
  tags,
  title
}
`);
export const GET_ALL_PRODUCT = defineQuery(`
  *[_type == "product"]{
    _id,
    title,
    slug,
     images[]{
    _key,
    "imageUrl": asset->url
  },
    salePrice,
    price,
    ratings,
  }
  `);
