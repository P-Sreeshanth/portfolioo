import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dhleunuxocblghounrxs.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRobGV1bnV4b2NibGdob3VucnhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5MjkxMTgsImV4cCI6MjA4MDUwNTExOH0.T8GzKF5ndrDnVRppFXebE6_z9O9M7rUdNpT5xfF2BeI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our vector store
export interface DocumentChunk {
  id: string;
  content: string;
  metadata: {
    source: string;
    type: 'resume' | 'project' | 'experience' | 'skill';
    title?: string;
  };
  embedding?: number[];
}

export interface SearchResult {
  id: string;
  content: string;
  metadata: any;
  similarity: number;
}

/**
 * Search for similar documents using vector similarity
 */
export async function searchSimilarDocuments(
  queryEmbedding: number[],
  matchCount: number = 5,
  matchThreshold: number = 0.7
): Promise<SearchResult[]> {
  try {
    const { data, error } = await supabase.rpc('match_documents', {
      query_embedding: queryEmbedding,
      match_count: matchCount,
      match_threshold: matchThreshold,
    });

    if (error) {
      console.error('Supabase search error:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Search error:', error);
    return [];
  }
}

/**
 * Insert a document chunk with its embedding
 */
export async function insertDocument(chunk: DocumentChunk): Promise<boolean> {
  try {
    const { error } = await supabase.from('documents').insert({
      id: chunk.id,
      content: chunk.content,
      metadata: chunk.metadata,
      embedding: chunk.embedding,
    });

    if (error) {
      console.error('Insert error:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Insert error:', error);
    return false;
  }
}

/**
 * Get all documents (for debugging/admin)
 */
export async function getAllDocuments(): Promise<DocumentChunk[]> {
  try {
    const { data, error } = await supabase
      .from('documents')
      .select('id, content, metadata');

    if (error) {
      console.error('Fetch error:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Fetch error:', error);
    return [];
  }
}

// SQL to create the documents table with pgvector:
/*
-- Enable the pgvector extension
create extension if not exists vector;

-- Create the documents table
create table documents (
  id text primary key,
  content text not null,
  metadata jsonb,
  embedding vector(384), -- Using all-MiniLM-L6-v2 dimension
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create an index for faster similarity search
create index on documents using ivfflat (embedding vector_cosine_ops)
with (lists = 100);

-- Create the similarity search function
create or replace function match_documents (
  query_embedding vector(384),
  match_count int default 5,
  match_threshold float default 0.7
)
returns table (
  id text,
  content text,
  metadata jsonb,
  similarity float
)
language sql stable
as $$
  select
    documents.id,
    documents.content,
    documents.metadata,
    1 - (documents.embedding <=> query_embedding) as similarity
  from documents
  where 1 - (documents.embedding <=> query_embedding) > match_threshold
  order by documents.embedding <=> query_embedding
  limit match_count;
$$;
*/
