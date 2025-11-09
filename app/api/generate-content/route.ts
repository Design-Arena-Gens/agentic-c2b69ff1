import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { niche, targetLength } = await request.json();

    // Simulate AI content generation
    // In production, this would call OpenAI API
    await new Promise(resolve => setTimeout(resolve, 2000));

    const contentIdeas = {
      'Tech Reviews': [
        'Top 10 Revolutionary Tech Gadgets of 2025',
        'Hidden Features in Popular Apps Nobody Knows About',
        'Tech Products That Failed But Shouldn\'t Have',
        'Budget Tech That Beats Expensive Alternatives'
      ],
      'Life Hacks': [
        '20 Life Hacks That Actually Work',
        'Clever Ways to Save Money Every Day',
        'Organization Hacks for Small Spaces',
        'Time-Saving Tricks for Busy People'
      ],
      'Personal Finance': [
        '7 Passive Income Streams to Start Today',
        'Money Mistakes Costing You Thousands',
        'How to Build Wealth on Any Income',
        'Smart Investment Strategies for Beginners'
      ],
      'History Facts': [
        'Ancient Mysteries Still Unsolved Today',
        'Historical Events That Changed Everything',
        'Forgotten Civilizations and Their Secrets',
        'True Stories More Shocking Than Fiction'
      ],
      'default': [
        `Amazing ${niche} Facts You Need to Know`,
        `The Ultimate ${niche} Guide for 2025`,
        `${niche}: What Nobody Tells You`,
        `Surprising ${niche} Secrets Revealed`
      ]
    };

    const ideas = contentIdeas[niche as keyof typeof contentIdeas] || contentIdeas['default'];
    const randomTitle = ideas[Math.floor(Math.random() * ideas.length)];

    const generatedContent = {
      title: randomTitle,
      description: `Discover the most comprehensive ${niche} content designed specifically for US audiences. This engaging video covers everything you need to know with expert insights and actionable takeaways.`,
      script: `[INTRO - 0:00-0:30]
Hey there! Welcome back to the channel. Today we're diving deep into ${niche}, and trust me, you don't want to miss this.

If you're new here, make sure to subscribe and hit that notification bell so you never miss our latest content.

[MAIN CONTENT - 0:30-${targetLength - 1}:30]
Let's jump right in with our first point...

${Array.from({ length: Math.floor(targetLength / 2) }, (_, i) =>
  `Point ${i + 1}: This is where we discuss an important aspect of ${niche}. We'll break down the key concepts, provide real-world examples, and show you exactly how to apply this information.`
).join('\n\n')}

[CONCLUSION - ${targetLength - 1}:30-${targetLength}:00]
So there you have it! These insights about ${niche} can really make a difference.

If you found this helpful, please give this video a thumbs up and drop a comment below letting me know what you think.

Don't forget to subscribe for more amazing content. See you in the next video!`,
      tags: [
        niche.toLowerCase().replace(/ /g, ''),
        'usa',
        '2025',
        'tutorial',
        'guide',
        'tips',
        'howto',
        'educational',
        'facts',
        'viral'
      ],
      estimatedLength: targetLength,
      thumbnailStyle: 'Bold text with vibrant colors and emotional expression',
      niche: niche
    };

    return NextResponse.json(generatedContent);
  } catch (error) {
    console.error('Error generating content:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}
