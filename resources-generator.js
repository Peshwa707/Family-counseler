// Resources Generator for Islamic Family Materials
class ResourcesGenerator {
    constructor() {
        this.communicationCards = [
            {
                id: 1,
                type: 'conversation_starter',
                title: 'Daily Check-in',
                prompt: 'What was the best part of your day and how did you see Allah\'s blessing in it?',
                category: 'daily_connection'
            },
            {
                id: 2,
                type: 'conversation_starter',
                title: 'Spiritual Growth',
                prompt: 'How did you feel Allah\'s presence today, and what can we do to strengthen that connection?',
                category: 'spiritual_growth'
            },
            {
                id: 3,
                type: 'conversation_starter',
                title: 'Challenges & Support',
                prompt: 'What challenge are you facing that our family can help you with through dua and support?',
                category: 'family_support'
            },
            {
                id: 4,
                type: 'conversation_starter',
                title: 'Islamic Learning',
                prompt: 'What did you learn about Islam today, and how can we apply it in our family?',
                category: 'islamic_education'
            },
            {
                id: 5,
                type: 'conversation_starter',
                title: 'Gratitude Reflection',
                prompt: 'Name three things you\'re grateful for today and how they bring you closer to Allah.',
                category: 'gratitude'
            },
            {
                id: 6,
                type: 'conversation_starter',
                title: 'Future Aspirations',
                prompt: 'What Islamic goal do you want to achieve, and how can our family support you?',
                category: 'goal_setting'
            }
        ];
        
        this.gratitudePrompts = [
            'I am grateful to Allah for creating you in my life because...',
            'One thing you did this week that made me happy was...',
            'I appreciate the way you practice Islam by...',
            'Your smile reminds me of Allah\'s mercy because...',
            'Thank you for helping our family by...',
            'I love how you make our home more Islamic by...',
            'Your patience teaches me about Prophet Muhammad\'s character when...',
            'I see Allah\'s blessing through you when...'
        ];
        
        this.quranicVerses = [
            {
                verse: 'And We made from them leaders guiding by Our command when they were patient and were certain of Our signs.',
                reference: 'Quran 32:24',
                theme: 'Leadership',
                reflection: 'How can we develop patience and certainty to become better leaders in our family?'
            },
            {
                verse: 'And whoever relies upon Allah - then He is sufficient for him. Indeed, Allah will accomplish His purpose.',
                reference: 'Quran 65:3',
                theme: 'Trust in Allah',
                reflection: 'In what family challenges do we need to strengthen our tawakkul (reliance on Allah)?'
            },
            {
                verse: 'And lower your wing to those who follow you of the believers.',
                reference: 'Quran 26:215',
                theme: 'Humility & Care',
                reflection: 'How can we show more humility and care towards each other in our family?'
            },
            {
                verse: 'And whoever does righteousness, whether male or female, while he is a believer - We will surely cause him to live a good life.',
                reference: 'Quran 16:97',
                theme: 'Righteous Living',
                reflection: 'What righteous actions can we increase as a family to achieve the good life?'
            },
            {
                verse: 'And We have enjoined upon man to be good to his parents.',
                reference: 'Quran 46:15',
                theme: 'Respecting Parents',
                reflection: 'How can children show more respect and gratitude to parents, and how can parents be more deserving of respect?'
            },
            {
                verse: 'And those who say, "Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous."',
                reference: 'Quran 25:74',
                theme: 'Family as Comfort',
                reflection: 'How can we make our family a source of comfort and joy for each other?'
            },
            {
                verse: 'And be patient, for indeed, Allah does not allow to be lost the reward of those who do good.',
                reference: 'Quran 11:115',
                theme: 'Patience',
                reflection: 'What situations require more patience in our family relationships?'
            },
            {
                verse: 'And cooperate in righteousness and piety, but do not cooperate in sin and aggression.',
                reference: 'Quran 5:2',
                theme: 'Cooperation in Good',
                reflection: 'How can we better cooperate in righteousness as a family unit?'
            },
            {
                verse: 'And whoever fears Allah - He will make for him a way out. And will provide for him from where he does not expect.',
                reference: 'Quran 65:2-3',
                theme: 'Divine Support',
                reflection: 'How does our taqwa (God-consciousness) affect our family\'s provision and success?'
            },
            {
                verse: 'And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them, they say words of peace.',
                reference: 'Quran 25:63',
                theme: 'Peaceful Character',
                reflection: 'How can we embody the character of the servants of the Most Merciful in our family interactions?'
            }
        ];
        
        this.conflictResolutionCards = [
            {
                id: 1,
                title: 'Pause and Reflect',
                step: 'When you feel angry, stop and make wudu. Say "A\'udhu billahi min ash-shaytani r-rajim."',
                reminder: 'Anger comes from Shaytan'
            },
            {
                id: 2,
                title: 'Listen to Understand',
                step: 'Listen without interrupting. Try to understand their feelings and perspective.',
                reminder: 'The Prophet ﷺ was the best listener'
            },
            {
                id: 3,
                title: 'Speak Kindly',
                step: 'Use gentle words and speak from your own perspective using "I" statements.',
                reminder: 'Kind speech is charity'
            },
            {
                id: 4,
                title: 'Find Common Ground',
                step: 'Identify shared values and goals. Remember you are on the same team.',
                reminder: 'United we stand, divided we fall'
            },
            {
                id: 5,
                title: 'Seek Islamic Solutions',
                step: 'Ask: "What would Prophet Muhammad ﷺ do in this situation?"',
                reminder: 'The best guidance is the Quran and Sunnah'
            },
            {
                id: 6,
                title: 'Make Dua Together',
                step: 'End conflicts by making dua together for guidance and unity.',
                reminder: 'Dua is the weapon of the believer'
            }
        ];
    }
    
    generateCommunicationCards(count = 6) {
        const selectedCards = this.communicationCards.slice(0, count);
        return selectedCards.map(card => ({
            ...card,
            instructions: 'Use this card to start meaningful family conversations. Take turns answering and listen with an open heart.'
        }));
    }
    
    generateGratitudeCards(count = 8) {
        const selectedPrompts = this.gratitudePrompts.slice(0, count);
        return selectedPrompts.map((prompt, index) => ({
            id: index + 1,
            type: 'gratitude',
            prompt: prompt,
            instructions: 'Express genuine gratitude to a family member using this prompt. Be specific and heartfelt.'
        }));
    }
    
    generateQuranicCollection() {
        return {
            title: 'Quranic Verses for Family Harmony',
            description: 'A collection of verses from the Quran specifically chosen to guide families toward peace, unity, and righteousness.',
            verses: this.quranicVerses,
            usageInstructions: 'Read one verse daily as a family. Discuss the reflection question and how you can apply the verse in your family life.',
            additionalResources: [
                'Tafsir Ibn Kathir for deeper understanding',
                'The Study Quran for comprehensive commentary',
                'Bayyinah TV for verse-by-verse explanations'
            ]
        };
    }
    
    generateConflictResolutionCards() {
        return {
            title: 'Islamic Conflict Resolution Cards',
            description: 'Step-by-step cards based on Quranic principles and Prophetic wisdom to resolve family conflicts peacefully.',
            cards: this.conflictResolutionCards,
            instructions: 'When a conflict arises, follow these steps in order. Take your time with each step and seek Allah\'s guidance throughout the process.',
            emergencySteps: [
                'Stop the argument immediately',
                'Separate and cool down',
                'Make wudu and pray two rakats',
                'Come back together when calm',
                'Follow the resolution steps'
            ]
        };
    }
    
    generateFamilyActivityCards() {
        const activities = [
            {
                title: 'Gratitude Circle',
                description: 'Each family member shares three things they\'re grateful for',
                duration: '15 minutes',
                materials: 'None needed',
                islamicConnection: 'Gratitude is a key Islamic virtue mentioned throughout the Quran'
            },
            {
                title: 'Quranic Reflection',
                description: 'Read a verse together and discuss its meaning for your family',
                duration: '20 minutes',
                materials: 'Quran, translation, tafsir',
                islamicConnection: 'The Quran is our primary guide for family life'
            },
            {
                title: 'Prophetic Stories',
                description: 'Share a story about Prophet Muhammad\'s family life and discuss lessons',
                duration: '25 minutes',
                materials: 'Seerah book or online resources',
                islamicConnection: 'The Prophet ﷺ is our best example in family matters'
            },
            {
                title: 'Charity Planning',
                description: 'Plan your family\'s charitable activities for the month',
                duration: '30 minutes',
                materials: 'Paper, pen, calculator',
                islamicConnection: 'Charity purifies wealth and hearts'
            },
            {
                title: 'Islamic History Lesson',
                description: 'Learn about a companion\'s family life and their virtues',
                duration: '20 minutes',
                materials: 'Islamic history books',
                islamicConnection: 'The companions are our role models'
            },
            {
                title: 'Family Goal Setting',
                description: 'Set spiritual, educational, and personal goals together',
                duration: '30 minutes',
                materials: 'Goal setting worksheet',
                islamicConnection: 'Planning is part of tawakkul (reliance on Allah)'
            }
        ];
        
        return {
            title: 'Islamic Family Activity Cards',
            description: 'Engaging activities that strengthen family bonds while building Islamic character and knowledge.',
            activities: activities,
            instructions: 'Choose one activity per week. Rotate who selects the activity to ensure everyone\'s interests are included.',
            tips: [
                'Be consistent but flexible',
                'Adapt activities to your family\'s needs',
                'Keep activities age-appropriate',
                'Focus on quality over quantity',
                'Make dua for success in your activities'
            ]
        };
    }
    
    generateHTMLCards(cards, title) {
        const html = `
        <div class='cards-container'>
            <div class='cards-header'>
                <h1 class='cards-title'>${title}</h1>
                <p class='cards-description'>Use these cards to strengthen your family relationships and build Islamic character.</p>
            </div>
            
            <div class='cards-grid'>
                ${cards.map(card => `
                    <div class='card'>
                        <div class='card-header'>
                            <h3 class='card-title'>${card.title || 'Gratitude Card'}</h3>
                            <span class='card-type'>${card.type || 'gratitude'}</span>
                        </div>
                        <div class='card-content'>
                            <p class='card-prompt'>${card.prompt}</p>
                            ${card.instructions ? `<p class='card-instructions'>${card.instructions}</p>` : ''}
                        </div>
                        ${card.category ? `<div class='card-category'>${card.category}</div>` : ''}
                    </div>
                `).join('')}
            </div>
            
            <div class='cards-footer'>
                <p class='usage-tip'>Tip: Use these cards regularly but naturally. The goal is meaningful connection, not forced conversation.</p>
            </div>
        </div>
        `;
        
        return html;
    }
    
    generatePDFCards(cards, title) {
        const html = this.generateHTMLCards(cards, title);
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>${title}</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
                        .cards-container { max-width: 1000px; margin: 0 auto; }
                        .cards-header { text-align: center; margin-bottom: 30px; }
                        .cards-title { font-size: 32px; color: #2C5F5D; margin-bottom: 10px; }
                        .cards-description { font-size: 16px; color: #666; margin-bottom: 20px; }
                        .cards-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
                        .card { background: white; border: 2px solid #D4AF37; border-radius: 12px; padding: 20px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); page-break-inside: avoid; }
                        .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
                        .card-title { font-size: 18px; font-weight: bold; color: #2C5F5D; }
                        .card-type { background: #9CAF88; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; }
                        .card-prompt { font-size: 16px; color: #333; margin-bottom: 15px; line-height: 1.4; }
                        .card-instructions { font-size: 14px; color: #666; font-style: italic; }
                        .card-category { margin-top: 10px; font-size: 12px; color: #9CAF88; }
                        .cards-footer { text-align: center; margin-top: 30px; padding: 20px; background: #e8f5e8; border-radius: 8px; }
                        .usage-tip { font-style: italic; color: #2C5F5D; }
                        @media print { 
                            body { margin: 0; background: white; } 
                            .cards-grid { grid-template-columns: repeat(2, 1fr); } 
                            .card { page-break-inside: avoid; margin-bottom: 10px; }
                        }
                    </style>
                </head>
                <body>${html}</body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }
}

// Initialize resources generator
const resourcesGen = new ResourcesGenerator();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ResourcesGenerator;
}