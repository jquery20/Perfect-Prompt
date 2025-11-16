import React from 'react';
import { CodeBracketIcon, MegaphoneIcon, PencilIcon, DocumentTextIcon, PhotoIcon } from '../components/Icons';

export interface PromptTemplate {
  title: string;
  description: string;
  prompt: string;
}

export interface TemplateCategory {
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  templates: PromptTemplate[];
}

export const promptTemplates: TemplateCategory[] = [
  {
    name: 'Creative Writing',
    icon: PencilIcon,
    templates: [
      {
        title: 'Story Starter',
        description: "Break through writer's block by generating a captivating opening paragraph that hooks the reader from the very first line.",
        prompt: 'Write the opening paragraph for a fantasy novel about a reluctant hero who discovers a hidden power.',
      },
      {
        title: 'Character Profile',
        description: 'Breathe life into your characters with a rich profile, complete with motivations, flaws, and a detailed backstory.',
        prompt: 'Create a detailed character profile for a cynical detective in a futuristic, rain-soaked city. Include their backstory, motivations, and a key flaw.',
      },
      {
        title: 'Poem Generation',
        description: 'Craft a beautiful poem that captures a specific mood or theme, perfect for expressing complex emotions through verse.',
        prompt: 'Write a short, melancholic poem about the changing of seasons from autumn to winter.',
      },
    ],
  },
  {
    name: 'Code Generation',
    icon: CodeBracketIcon,
    templates: [
      {
        title: 'Python Function',
        description: 'Quickly generate a clean, functional Python script for a specific task, complete with comments and best practices.',
        prompt: 'Write a Python function that takes a list of URLs and returns a dictionary with the status code for each URL.',
      },
      {
        title: 'React Component',
        description: 'Instantly scaffold a reusable React component in TypeScript, saving you time on boilerplate setup.',
        prompt: 'Generate the code for a reusable React button component with customizable props for color, size, and onClick handler. Use TypeScript.',
      },
      {
        title: 'SQL Query',
        description: 'Construct a powerful SQL query to extract precise insights from your database, handling complex joins and aggregations.',
        prompt: 'Write an SQL query to find the top 5 customers with the highest total order value in the last quarter, joining the `customers` and `orders` tables.',
      },
    ],
  },
  {
    name: 'Marketing Copy',
    icon: MegaphoneIcon,
    templates: [
      {
        title: 'Product Description',
        description: 'Create persuasive, benefit-driven product descriptions that turn browsers into buyers and boost your sales.',
        prompt: 'Write a persuasive and exciting product description for a new line of eco-friendly, noise-cancelling headphones.',
      },
      {
        title: 'Email Subject Line',
        description: 'Generate a list of irresistible email subject lines designed to skyrocket your open rates and drive engagement.',
        prompt: 'Generate 5 catchy and click-worthy email subject lines for a 20% off flash sale on summer apparel.',
      },
      {
        title: 'Social Media Post',
        description: 'Craft a thumb-stopping social media post that captures attention and encourages likes, shares, and comments.',
        prompt: 'Write a short, engaging Twitter post announcing the launch of a new mobile app for budget tracking. Include relevant hashtags.',
      },
    ],
  },
  {
    name: 'Content Summarization',
    icon: DocumentTextIcon,
    templates: [
      {
        title: 'Article Summarizer',
        description: 'Condense long articles or reports into a concise summary, capturing the key points and main arguments.',
        prompt: 'Summarize the following article into three key bullet points, followed by a one-paragraph conclusion. [Paste article text here]',
      },
      {
        title: 'Meeting Recap',
        description: 'Transform lengthy meeting transcripts into a clear, actionable summary with key decisions and next steps.',
        prompt: 'Take the following meeting transcript and generate a summary. The summary should include a list of attendees, key decisions made, and a list of action items with assigned owners. [Paste transcript here]',
      },
      {
        title: 'TL;DR Generator',
        description: 'Create an ultra-short, informal "Too Long; Didn\'t Read" summary for emails, posts, or any text.',
        prompt: 'Create a TL;DR (Too Long; Didn\'t Read) version of the following text, capturing the main point in a single, witty sentence. [Paste text here]',
      },
    ],
  },
  {
    name: 'Image Generation',
    icon: PhotoIcon,
    templates: [
      {
        title: 'Photorealistic Scene',
        description: 'Craft a highly detailed prompt for generating stunning, true-to-life images with realistic lighting and textures.',
        prompt: 'Create a prompt for a photorealistic image of a vintage Airstream trailer parked in a misty redwood forest at sunrise. Emphasize cinematic lighting and atmospheric perspective.',
      },
      {
        title: 'Fantasy Character Art',
        description: 'Design a rich, imaginative prompt for creating a unique fantasy character, specifying their appearance, gear, and mood.',
        prompt: 'Generate a prompt for a digital painting of an elven rogue, with glowing tattoos, leather armor, and holding an ornate, magical dagger. The style should be dark fantasy.',
      },
      {
        title: 'Abstract Art',
        description: 'Generate a prompt to create a piece of abstract art that visually represents a complex emotion or concept.',
        prompt: 'Design a prompt to generate an abstract digital artwork representing the feeling of "serene chaos." Use a vibrant color palette and a mix of sharp geometric shapes and soft, flowing lines.',
      },
    ],
  },
];