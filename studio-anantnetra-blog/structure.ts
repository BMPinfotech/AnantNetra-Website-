import {type StructureResolver} from 'sanity/structure'

import BlogDashboard from './components/BlogDashboard'

export const blogStructure: StructureResolver = (S) =>
  S.list()
    .title('AnantNetra Content')
    .items([
      S.listItem()
        .title('Blog')
        .id('blog')
        .child(
          S.list()
            .title('Blog')
            .items([
              S.listItem()
                .title('Blog Dashboard')
                .id('blog-dashboard')
                .child(S.component(BlogDashboard).title('Blog Dashboard')),
              S.divider(),
              S.listItem()
                .title('All Articles')
                .id('all-posts')
                .child(S.documentTypeList('post').title('All Articles')),
              S.listItem()
                .title('Published Articles')
                .id('published-posts')
                .child(
                  S.documentTypeList('post')
                    .title('Published Articles')
                    .filter('_type == "post" && !(_id in path("drafts.**"))')
                    .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
                ),
              S.listItem()
                .title('Draft Articles')
                .id('draft-posts')
                .child(
                  S.documentTypeList('post')
                    .title('Draft Articles')
                    .filter('_type == "post" && _id in path("drafts.**")')
                    .defaultOrdering([{field: '_updatedAt', direction: 'desc'}]),
                ),
              S.listItem()
                .title('Featured Articles')
                .id('featured-posts')
                .child(
                  S.documentTypeList('post')
                    .title('Featured Articles')
                    .filter('_type == "post" && featured == true'),
                ),
              S.divider(),
              S.documentTypeListItem('category').title('Categories'),
              S.documentTypeListItem('author').title('Authors'),
            ]),
        ),
      S.listItem()
        .title('Press & Newsroom')
        .id('press-newsroom')
        .child(
          S.documentTypeList('pressRelease')
            .title('Press Releases')
            .defaultOrdering([{field: 'date', direction: 'desc'}]),
        ),
      S.listItem()
        .title('Knowledge Base')
        .id('knowledge-base')
        .child(
          S.list()
            .title('Knowledge Base')
            .items([
              S.documentTypeListItem('knowledgeBaseArticle').title('Articles'),
            ]),
        ),
      S.listItem()
        .title('Research')
        .id('research')
        .child(
          S.documentTypeList('whitepaper')
            .title('Whitepapers')
            .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
        ),
    ])
