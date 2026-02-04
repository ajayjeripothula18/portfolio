const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Create a PDF document
const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 50, bottom: 50, left: 50, right: 50 }
});

// Pipe to a file
const outputPath = path.join(__dirname, '..', 'public', 'resume.pdf');
doc.pipe(fs.createWriteStream(outputPath));

// Helper functions
const addSection = (title) => {
    doc.moveDown(0.5);
    doc.fontSize(14).font('Helvetica-Bold').fillColor('#1a1a1a').text(title, { underline: true });
    doc.moveDown(0.3);
};

const addText = (text, options = {}) => {
    doc.fontSize(10).font('Helvetica').fillColor('#333333').text(text, options);
};

const addBold = (text, options = {}) => {
    doc.fontSize(10).font('Helvetica-Bold').fillColor('#1a1a1a').text(text, options);
};

// Header
doc.fontSize(24).font('Helvetica-Bold').fillColor('#0066cc').text('AJAY JERIPOTHULA', { align: 'center' });
doc.moveDown(0.3);
doc.fontSize(10).font('Helvetica').fillColor('#666666')
    .text('ajayjeripothula705@gmail.com | +91 9966151953 | Hyderabad, India', { align: 'center' });
doc.text('GitHub: github.com/ajayjeripothula18 | LinkedIn: linkedin.com/in/ajayjeripothula1809', { align: 'center' });

// Education
addSection('EDUCATION');
addBold('JB Institute of Engineering and Technology, Hyderabad', { continued: true });
addText(' — May 2023');
addText('Bachelor of Technology, Computer Science and Technology | GPA: 8.2');

// Experience
addSection('EXPERIENCE');

addBold('Hypermiles TravelTech Pvt Ltd – Technical Team Lead', { continued: true });
addText(' | November 2024 – Present');
addText('• Working on microservices-based online travel booking ecosystem (flights, hotels, buses)');
addText('• Building multi-tenant SaaS application using NestJS, TypeScript, MySQL, and Redis');
addText('• Implemented JWT/OAuth2 authentication and Redis multi-level caching');
addText('• Designed and deployed services using Docker, Kubernetes, and RabbitMQ');
addText('• Leading and mentoring 3 developers, overseeing onboarding and skill development');
doc.moveDown(0.3);

addBold('Eidiko System Integrators – Software Engineer', { continued: true });
addText(' | June 2023 – August 2024');
addText('• Developed banking microservices using Java Spring Boot and IBM API Connect');
addText('• Utilized IBM DataPower and App Connect for system integration');
addText('• Led and mentored team of 10 junior developers with structured training');
addText('• Conducted technical reviews, code walkthroughs, and knowledge-sharing sessions');
doc.moveDown(0.3);

addBold('Happy Trails Travel – Contract', { continued: true });
addText(' | 2 Weeks');
addText('• Delivered end-to-end mobile-first travel website with CI/CD deployment');
addText('• Engineered performant frontend using HTML5, CSS3, and Vanilla JavaScript');
addText('• Integrated lead-capture with Google Sheets tracking | www.happytrailstravel.in');

// Technical Skills
addSection('TECHNICAL SKILLS');
addText('Programming: Java, JavaScript, TypeScript, C++, SQL, HTML/CSS');
addText('Frameworks & Backend: Spring Boot, NestJS, Express.js');
addText('Databases: MySQL, PostgreSQL');
addText('DevOps & Cloud: Docker, Kubernetes, Jenkins, Git, Redis, CI/CD pipelines');
addText('API Development: REST APIs, IBM API Connect, DataPower, Postman');

// Research
addSection('RESEARCH & PUBLICATIONS');
addBold('AI-Based E-Commerce Chatbot – Published in IJSRSET');
addText('• Designed AI-driven web-based chatbot for product discovery and query resolution');
addText('• Implemented NLP-based intent recognition and response handling');
addText('• Article ID: IJSRSET2310280');

// Finalize
doc.end();

console.log('PDF generated successfully at:', outputPath);
