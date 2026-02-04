type GTagEvent = {
    action: string;
    category: string;
    label: string;
    value?: number;
};

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({ action, category, label, value }: GTagEvent) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value,
        });
    }
};

export const trackContactSubmit = () => {
    event({
        action: 'submit_form',
        category: 'Contact',
        label: 'Contact Form Submission',
    });
};

export const trackResumeDownload = () => {
    event({
        action: 'download',
        category: 'Resume',
        label: 'Resume PDF Download',
    });
};

export const trackProjectView = (projectId: string) => {
    event({
        action: 'view_item',
        category: 'Projects',
        label: projectId,
    });
};

export const trackExternalLink = (url: string) => {
    event({
        action: 'click',
        category: 'External Link',
        label: url,
    });
};
