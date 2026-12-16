import { postSchema, skillsSchema } from '@lib/schemas'
import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'

const skillsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/skills' }),
  schema: skillsSchema,
})

const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: postSchema,
})

export const collections = {
  skills: skillsCollection,
  posts: postsCollection,
}
