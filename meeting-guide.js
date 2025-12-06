// Family Meeting Guide Generator
class FamilyMeetingGuide {
    constructor() {
        this.templates = {
            weekly: {
                title: 'Weekly Family Meeting',
                duration: '60 minutes',
                frequency: 'Every Friday after Maghrib',
                agenda: [
                    'Opening with Quranic recitation (5 min)',
                    'Family check-in and emotional temperature (10 min)',
                    'Review of previous week\'s goals and challenges (10 min)',
                    'Planning upcoming week activities and responsibilities (15 min)',
                    'Addressing any concerns or conflicts (15 min)',
                    'Setting new family goals (10 min)',
                    'Closing with family dua (5 min)'
                ],
                discussionTopics: [
                    'How was your week spiritually?',
                    'What challenges did you face?',
                    'What are you grateful for this week?',
                    'How can we support each other better?',
                    'What Islamic goals do we want to set?'
                ]
            },
            
            monthly: {
                title: 'Monthly Family Planning Meeting',
                duration: '90 minutes',
                frequency: 'First Saturday of each month',
                agenda: [
                    'Opening with Surah Al-Fatiha and intentions (5 min)',
                    'Review of previous month\'s spiritual progress (15 min)',
                    'Financial planning and budgeting discussion (20 min)',
                    'Educational goals and learning plans (15 min)',
                    'Community service and charity planning (15 min)',
                    'Family recreation and bonding activities (10 min)',
                    'Addressing major family decisions (15 min)',
                    'Setting monthly family theme and goals (10 min)',
                    'Closing with collective dua (5 min)'
                ],
                discussionTopics: [
                    'What did we achieve as a family this month?',
                    'Where do we need to improve our worship?',
                    'How are we managing our finances Islamically?',
                    'What new skills or knowledge do we want to gain?',
                    'How can we contribute more to our community?',
                    'What recreational activities would bring us closer?',
                    'Are there any major decisions we need to make together?'
                ]
            },
            
            emergency: {
                title: 'Emergency Family Meeting',
                duration: '30 minutes',
                frequency: 'As needed, when urgent issues arise',
                agenda: [
                    'Calm opening with dhikr (2 min)',
                    'Clearly stating the issue or concern (5 min)',
                    'Allowing each person to share their perspective (10 min)',
                    'Brainstorming solutions together (8 min)',
                    'Agreeing on immediate action steps (3 min)',
                    'Closing with prayer for guidance (2 min)'
                ],
                discussionTopics: [
                    'What is the exact nature of the problem?',
                    'How is this affecting each family member?',
                    'What are possible solutions from an Islamic perspective?',
                    'What immediate steps can we take?',
                    'How can we prevent this issue in the future?'
                ]
            }
        };
        
        this.conflictResolutionSteps = [
            'Stop and make wudu (ablution)',
            'Seek refuge in Allah from Shaytan',
            'Take three deep breaths and calm down',
            'Listen to understand, not to respond',
            'Speak from your own perspective using "I" statements',
            'Find common ground and shared values',
            'Propose solutions that benefit everyone',
            'Agree on a clear action plan',
            'Follow up to ensure the solution is working'
        ];
        
        this.familyGoals = {
            spiritual: [
                'Pray all five prayers together as a family',
                'Complete one juz of Quran recitation weekly',
                'Learn and practice a new dhikr daily',
                'Attend Friday prayers together',
                'Fast on Mondays and Thursdays'
            ],
            educational: [
                'Read Islamic stories together twice a week',
                'Learn the meaning of 10 Quranic verses',
                'Study the seerah (prophet\'s biography)',
                'Learn Arabic basics together',
                'Attend Islamic lectures or classes'
            ],
            social: [
                'Visit relatives monthly',
                'Host iftar for neighbors during Ramadan',
                'Volunteer at the mosque or community center',
                'Invite friends for Islamic study circles',
                'Participate in community service projects'
            ],
            personal: [
                'Exercise together three times a week',
                'Have device-free family time daily',
                'Practice gratitude by sharing three good things daily',
                'Learn a new skill or hobby together',
                'Plan monthly family outings'
            ]
        };
    }
    
    generateGuide(type, options = {}) {
        const template = this.templates[type];
        if (!template) {
            throw new Error(`Invalid meeting type: ${type}`);
        }
        
        const guide = {
            title: template.title,
            duration: template.duration,
            frequency: template.frequency,
            date: options.date || new Date().toLocaleDateString(),
            facilitator: options.facilitator || 'Family Leader',
            attendees: options.attendees || ['Father', 'Mother', 'Children'],
            agenda: template.agenda,
            discussionTopics: template.discussionTopics,
            groundRules: this.getGroundRules(),
            conflictResolution: this.conflictResolutionSteps,
            suggestedGoals: this.getSuggestedGoals(options.goalTypes),
            actionPlanTemplate: this.getActionPlanTemplate(),
            followUpTemplate: this.getFollowUpTemplate()
        };
        
        return guide;
    }
    
    getGroundRules() {
        return [
            'Speak respectfully to all family members',
            'Listen actively without interrupting',
            'Keep personal matters confidential',
            'Focus on solutions, not blame',
            'Follow Islamic etiquette (adab) in discussions',
            'Give everyone a chance to speak',
            'Stay on topic and manage time wisely',
            'End with positive intentions and prayers'
        ];
    }
    
    getSuggestedGoals(goalTypes = ['spiritual', 'educational']) {
        const goals = {};
        
        goalTypes.forEach(type => {
            if (this.familyGoals[type]) {
                goals[type] = this.familyGoals[type];
            }
        });
        
        return goals;
    }
    
    getActionPlanTemplate() {
        return {
            goal: '',
            specificActions: [],
            responsiblePerson: '',
            deadline: '',
            resourcesNeeded: [],
            successCriteria: '',
            potentialObstacles: [],
            contingencyPlans: []
        };
    }
    
    getFollowUpTemplate() {
        return {
            date: '',
            goalsReviewed: [],
            progressMade: [],
            challengesFaced: [],
            adjustmentsNeeded: [],
            newGoalsSet: [],
            lessonsLearned: '',
            nextMeetingDate: ''
        };
    }
    
    generateHTMLGuide(guide) {
        const html = `
        <div class='meeting-guide-container'>
            <div class='guide-header'>
                <h1 class='guide-title'>${guide.title}</h1>
                <div class='meeting-details'>
                    <p><strong>Date:</strong> ${guide.date}</p>
                    <p><strong>Duration:</strong> ${guide.duration}</p>
                    <p><strong>Frequency:</strong> ${guide.frequency}</p>
                    <p><strong>Facilitator:</strong> ${guide.facilitator}</p>
                    <p><strong>Attendees:</strong> ${guide.attendees.join(', ')}</p>
                </div>
            </div>
            
            <div class='guide-section'>
                <h2>Meeting Agenda</h2>
                <ol class='agenda-list'>
                    ${guide.agenda.map((item, index) => `<li><strong>${index + 1}.</strong> ${item}</li>`).join('')}
                </ol>
            </div>
            
            <div class='guide-section'>
                <h2>Discussion Topics</h2>
                <ul class='topics-list'>
                    ${guide.discussionTopics.map(topic => `<li>${topic}</li>`).join('')}
                </ul>
            </div>
            
            <div class='guide-section'>
                <h2>Ground Rules</h2>
                <ul class='rules-list'>
                    ${guide.groundRules.map(rule => `<li>${rule}</li>`).join('')}
                </ul>
            </div>
            
            <div class='guide-section'>
                <h2>Conflict Resolution Steps</h2>
                <ol class='conflict-steps'>
                    ${guide.conflictResolution.map((step, index) => `<li><strong>${index + 1}.</strong> ${step}</li>`).join('')}
                </ol>
            </div>
            
            ${Object.keys(guide.suggestedGoals).length > 0 ? `
            <div class='guide-section'>
                <h2>Suggested Family Goals</h2>
                ${Object.entries(guide.suggestedGoals).map(([type, goals]) => `
                    <div class='goal-category'>
                        <h3>${type.charAt(0).toUpperCase() + type.slice(1)} Goals</h3>
                        <ul>
                            ${goals.map(goal => `<li>${goal}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            <div class='guide-section'>
                <h2>Action Plan Template</h2>
                <div class='template-grid'>
                    <div class='template-field'><label>Goal:</label><input type='text' placeholder='What do we want to achieve?'></div>
                    <div class='template-field'><label>Specific Actions:</label><textarea placeholder='List the steps needed'></textarea></div>
                    <div class='template-field'><label>Responsible Person:</label><input type='text' placeholder='Who will lead this?'></div>
                    <div class='template-field'><label>Deadline:</label><input type='date'></div>
                    <div class='template-field'><label>Resources Needed:</label><textarea placeholder='What do we need to succeed?'></textarea></div>
                    <div class='template-field'><label>Success Criteria:</label><input type='text' placeholder='How will we measure success?'></div>
                </div>
            </div>
            
            <div class='guide-footer'>
                <p class='reminder'>Remember: The goal is not perfection, but progress in building a home that pleases Allah.</p>
            </div>
        </div>
        `;
        
        return html;
    }
    
    generatePDFGuide(guide) {
        const html = this.generateHTMLGuide(guide);
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>Family Meeting Guide - ${guide.title}</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                        .meeting-guide-container { max-width: 800px; margin: 0 auto; }
                        .guide-header { text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #2C5F5D; }
                        .guide-title { font-size: 28px; color: #2C5F5D; margin-bottom: 10px; }
                        .meeting-details { background: #f9f9f9; padding: 15px; border-radius: 8px; }
                        .meeting-details p { margin: 5px 0; }
                        .guide-section { margin-bottom: 25px; }
                        .guide-section h2 { color: #2C5F5D; border-bottom: 1px solid #D4AF37; padding-bottom: 5px; margin-bottom: 15px; }
                        .agenda-list, .topics-list, .rules-list, .conflict-steps { padding-left: 20px; }
                        .agenda-list li, .topics-list li, .rules-list li, .conflict-steps li { margin-bottom: 8px; }
                        .goal-category { margin-bottom: 15px; }
                        .goal-category h3 { color: #9CAF88; margin-bottom: 8px; }
                        .template-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
                        .template-field { margin-bottom: 15px; }
                        .template-field label { display: block; font-weight: bold; margin-bottom: 5px; color: #2C5F5D; }
                        .template-field input, .template-field textarea { width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
                        .template-field textarea { height: 60px; }
                        .guide-footer { text-align: center; margin-top: 30px; padding: 20px; background: #f0f8f0; border-radius: 8px; }
                        .reminder { font-style: italic; color: #2C5F5D; font-size: 16px; }
                        @media print { body { margin: 0; } .meeting-guide-container { max-width: none; } }
                    </style>
                </head>
                <body>${html}</body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }
}

// Initialize meeting guide generator
const meetingGuide = new FamilyMeetingGuide();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FamilyMeetingGuide;
}