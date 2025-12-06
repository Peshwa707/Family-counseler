// Islamic Calendar Generator
class IslamicCalendarGenerator {
    constructor() {
        this.months = [
            'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
            'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Shaban',
            'Ramadan', 'Shawwal', 'Dhu al-Qidah', 'Dhu al-Hijjah'
        ];
        
        this.islamicEvents = {
            'Muharram 1': 'Islamic New Year',
            'Muharram 10': 'Day of Ashura',
            'Rabi al-Awwal 12': 'Mawlid (Prophet\'s Birthday)',
            'Rajab 27': 'Isra and Miraj',
            'Ramadan 1': 'Beginning of Ramadan',
            'Ramadan 27': 'Laylat al-Qadr',
            'Shawwal 1': 'Eid al-Fitr',
            'Dhu al-Hijjah 10': 'Eid al-Adha'
        };
        
        this.weeklyActivities = [
            'Monday: Family Quran Study',
            'Tuesday: Islamic History Lesson',
            'Wednesday: Charity Planning',
            'Thursday: Family Game Night',
            'Friday: Jummah Preparation',
            'Saturday: Community Service',
            'Sunday: Family Reflection'
        ];
    }
    
    generateCalendar(year, month, options = {}) {
        const today = new Date();
        const currentMonth = month || today.getMonth();
        const currentYear = year || today.getFullYear();
        
        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();
        
        const calendar = {
            monthName: this.getMonthName(currentMonth),
            year: currentYear,
            days: [],
            islamicDate: this.getIslamicDate(firstDay),
            prayers: this.getPrayerTimes(),
            activities: this.weeklyActivities
        };
        
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            calendar.days.push({ day: '', events: [], activities: [] });
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(currentYear, currentMonth, day);
            const dayOfWeek = date.getDay();
            const events = this.getEventsForDate(date);
            const activities = this.getActivitiesForDate(date, dayOfWeek);
            
            calendar.days.push({
                day: day,
                events: events,
                activities: activities,
                isToday: this.isToday(date, today),
                islamicDate: this.getIslamicDate(date)
            });
        }
        
        return calendar;
    }
    
    getMonthName(monthIndex) {
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        return monthNames[monthIndex];
    }
    
    getIslamicDate(date) {
        // Simplified Islamic date calculation (approximate)
        // In a real implementation, you would use a proper Islamic calendar library
        const jd = this.getJulianDay(date);
        const islamicJd = jd - 1948439; // Approximate conversion
        const islamicYear = Math.floor(islamicJd / 354.367) + 1;
        const dayOfYear = islamicJd % 354.367;
        
        let month = 0;
        let day = dayOfYear;
        
        // Approximate month lengths (alternating 30 and 29 days)
        const monthLengths = [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29];
        
        for (let i = 0; i < 12; i++) {
            if (day > monthLengths[i]) {
                day -= monthLengths[i];
                month++;
            } else {
                break;
            }
        }
        
        return {
            day: Math.floor(day),
            month: this.months[month],
            year: islamicYear
        };
    }
    
    getJulianDay(date) {
        const a = Math.floor((14 - (date.getMonth() + 1)) / 12);
        const y = date.getFullYear() - a;
        const m = (date.getMonth() + 1) + 12 * a - 3;
        
        return date.getDate() + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + 1721119;
    }
    
    getPrayerTimes() {
        // Simplified prayer times (would normally be calculated based on location)
        return {
            fajr: '05:30',
            dhuhr: '12:30',
            asr: '15:45',
            maghrib: '18:15',
            isha: '19:45'
        };
    }
    
    getEventsForDate(date) {
        const events = [];
        const islamicDate = this.getIslamicDate(date);
        const key = `${islamicDate.month} ${islamicDate.day}`;
        
        if (this.islamicEvents[key]) {
            events.push(this.islamicEvents[key]);
        }
        
        // Add weekly events
        const dayOfWeek = date.getDay();
        if (dayOfWeek === 5) { // Friday
            events.push('Jummah Prayer');
        }
        
        return events;
    }
    
    getActivitiesForDate(date, dayOfWeek) {
        const activities = [];
        
        // Add weekly activity
        if (this.weeklyActivities[dayOfWeek]) {
            activities.push(this.weeklyActivities[dayOfWeek]);
        }
        
        // Add monthly activities
        if (date.getDate() === 1) {
            activities.push('Monthly Family Goal Setting');
        }
        
        if (date.getDate() === 15) {
            activities.push('Mid-month Family Review');
        }
        
        return activities;
    }
    
    isToday(date, today) {
        return date.toDateString() === today.toDateString();
    }
    
    generateHTMLCalendar(calendar) {
        let html = `
        <div class='calendar-container'>
            <div class='calendar-header'>
                <h2 class='calendar-title'>${calendar.monthName} ${calendar.year}</h2>
                <div class='islamic-date'>Islamic Date: ${calendar.islamicDate.day} ${calendar.islamicDate.month} ${calendar.islamicDate.year}</div>
            </div>
            
            <div class='calendar-grid'>
                <div class='day-header'>Sun</div>
                <div class='day-header'>Mon</div>
                <div class='day-header'>Tue</div>
                <div class='day-header'>Wed</div>
                <div class='day-header'>Thu</div>
                <div class='day-header'>Fri</div>
                <div class='day-header'>Sat</div>
        `;
        
        calendar.days.forEach(day => {
            if (day.day === '') {
                html += `<div class='day-cell empty'></div>`;
            } else {
                const isTodayClass = day.isToday ? 'today' : '';
                const hasEvents = day.events.length > 0 ? 'has-events' : '';
                
                html += `
                    <div class='day-cell ${isTodayClass} ${hasEvents}'>
                        <div class='day-number'>${day.day}</div>
                        <div class='islamic-date-small'>${day.islamicDate.day}</div>
                `;
                
                if (day.events.length > 0) {
                    html += `<div class='events'>`;
                    day.events.forEach(event => {
                        html += `<span class='event'>${event}</span>`;
                    });
                    html += `</div>`;
                }
                
                html += `</div>`;
            }
        });
        
        html += `
            </div>
            
            <div class='calendar-footer'>
                <div class='prayer-times'>
                    <h4>Prayer Times</h4>
                    <div class='prayer-grid'>
                        <span>Fajr: ${calendar.prayers.fajr}</span>
                        <span>Dhuhr: ${calendar.prayers.dhuhr}</span>
                        <span>Asr: ${calendar.prayers.asr}</span>
                        <span>Maghrib: ${calendar.prayers.maghrib}</span>
                        <span>Isha: ${calendar.prayers.isha}</span>
                    </div>
                </div>
                
                <div class='weekly-activities'>
                    <h4>Weekly Family Activities</h4>
                    <ul>
        `;
        
        calendar.activities.forEach(activity => {
            html += `<li>${activity}</li>`;
        });
        
        html += `
                    </ul>
                </div>
            </div>
        </div>
        `;
        
        return html;
    }
    
    generatePDFCalendar(calendar) {
        // This would integrate with a PDF library like jsPDF
        // For now, we'll create a print-friendly version
        const html = this.generateHTMLCalendar(calendar);
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>Family Spiritual Calendar - ${calendar.monthName} ${calendar.year}</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; }
                        .calendar-container { max-width: 800px; margin: 0 auto; }
                        .calendar-header { text-align: center; margin-bottom: 20px; }
                        .calendar-title { font-size: 24px; font-weight: bold; margin-bottom: 5px; }
                        .islamic-date { font-size: 14px; color: #666; }
                        .calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 1px; background: #ddd; border: 1px solid #ddd; }
                        .day-header { background: #2C5F5D; color: white; padding: 10px; text-align: center; font-weight: bold; }
                        .day-cell { background: white; padding: 10px; min-height: 80px; position: relative; }
                        .day-cell.today { background: #D4AF37; color: white; }
                        .day-number { font-size: 16px; font-weight: bold; }
                        .islamic-date-small { font-size: 10px; color: #666; }
                        .event { display: block; font-size: 10px; background: #9CAF88; color: white; padding: 2px 4px; margin: 1px 0; border-radius: 3px; }
                        .calendar-footer { margin-top: 30px; }
                        .prayer-times, .weekly-activities { margin-bottom: 20px; }
                        .prayer-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-top: 10px; }
                        .prayer-grid span { text-align: center; padding: 5px; background: #f0f0f0; border-radius: 3px; }
                        ul { padding-left: 20px; }
                        @media print { body { margin: 0; } .calendar-container { max-width: none; } }
                    </style>
                </head>
                <body>${html}</body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }
}

// Initialize calendar generator
const calendarGen = new IslamicCalendarGenerator();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = IslamicCalendarGenerator;
}