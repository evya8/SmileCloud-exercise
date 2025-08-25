// Triangle Calculator - JavaScript File

class TriangleCalculator {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.points = [];
        this.angles = [];
        
        this.init();
    }
    
    init() {
        // Events 
        document.getElementById('showTriangleBtn').addEventListener('click', () => this.showTriangle());
        document.getElementById('backBtn').addEventListener('click', () => this.goBack());
    }
    
    getInputPoints() {
        // Get points from input fields
        return [
            {
                x: parseFloat(document.getElementById('x1').value) || 0,
                y: parseFloat(document.getElementById('y1').value) || 0
            },
            {
                x: parseFloat(document.getElementById('x2').value) || 0,
                y: parseFloat(document.getElementById('y2').value) || 0
            },
            {
                x: parseFloat(document.getElementById('x3').value) || 0,
                y: parseFloat(document.getElementById('y3').value) || 0
            }
        ];
    }
    
    showTriangle() {
        // Get input points
        this.points = this.getInputPoints();
        
        // Calculate angles
        this.angles = this.calculateAllAngles(this.points);
        
        // Show display page
        document.getElementById('input-page').style.display = 'none';
        document.getElementById('display-page').style.display = 'block';
        
        // Initialize canvas and draw triangle
        this.initCanvas();
        this.drawTriangle();
        this.displayAnglesInfo();
    }
    
    goBack() {
        document.getElementById('display-page').style.display = 'none';
        document.getElementById('input-page').style.display = 'block';
    }
    
    initCanvas() {
        this.canvas = document.getElementById('triangleCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Canvas style
        this.ctx.lineWidth = 2;
        this.ctx.strokeStyle = '#2d3748';
        this.ctx.fillStyle = '#2d3748';
        this.ctx.font = '14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
    }
    
    calculateDistance(p1, p2) {
        return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
    }
    
    calculateAngle(vertex, p1, p2) {
        // Calculate angle at point using cosines
        const a = this.calculateDistance(p1, p2); 
        const b = this.calculateDistance(vertex, p1);
        const c = this.calculateDistance(vertex, p2);
        
        // Law of cosines: cos(angle) = (b² + c² - a²) / (2bc)
        const cosAngle = (b * b + c * c - a * a) / (2 * b * c);
        
        const angleRad = Math.acos(cosAngle);
        const angleDeg = angleRad * (180 / Math.PI);
        
        return {
            radians: angleRad,
            degrees: angleDeg
        };
    }
    
    calculateAllAngles(points) {
        const [p1, p2, p3] = points;
        
        return [
            {
                vertex: p1,
                ...this.calculateAngle(p1, p2, p3),
                label: 'A'
            },
            {
                vertex: p2,
                ...this.calculateAngle(p2, p1, p3),
                label: 'B'
            },
            {
                vertex: p3,
                ...this.calculateAngle(p3, p1, p2),
                label: 'C'
            }
        ];
    }
    
    drawTriangle() {
        const [p1, p2, p3] = this.points;
        
        // Draw triangle outline
        this.ctx.beginPath();
        this.ctx.moveTo(p1.x, p1.y);
        this.ctx.lineTo(p2.x, p2.y);
        this.ctx.lineTo(p3.x, p3.y);
        this.ctx.closePath();
        this.ctx.stroke();
        
        // Draw triangle points as small circles
        this.drawPoint(p1, 'A');
        this.drawPoint(p2, 'B');
        this.drawPoint(p3, 'C');
        
        // Draw angle arcs and labels
        this.angles.forEach((angle, index) => {
            this.drawAngleArc(angle, index);
        });
    }
    
    drawPoint(point, label) {
        // Draw point circle
        this.ctx.beginPath();
        this.ctx.arc(point.x, point.y, 4, 0, 2 * Math.PI);
        this.ctx.fillStyle = '#667eea';
        this.ctx.fill();
        
        // Draw point label
        this.ctx.fillStyle = '#2d3748';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.fillText(label, point.x, point.y - 20);
    }
    
    drawAngleArc(angle, index) {
        const point = angle.vertex;
        const otherPoints = this.points.filter(p => p !== point);
        const [p1, p2] = otherPoints;
        
        // Calculate angles for arc
        const angle1 = Math.atan2(p1.y - point.y, p1.x - point.x);
        const angle2 = Math.atan2(p2.y - point.y, p2.x - point.x);
        
        // Draw the smaller arc (inside the triangle)
        let startAngle = angle1;
        let endAngle = angle2;
        
        // Normalize angles
        if (startAngle < 0) startAngle += 2 * Math.PI;
        if (endAngle < 0) endAngle += 2 * Math.PI;
        
        // Determine if we should draw clockwise or counterclockwise
        let angleDiff = endAngle - startAngle;
        if (angleDiff > Math.PI) {
            angleDiff -= 2 * Math.PI;
        } else if (angleDiff < -Math.PI) {
            angleDiff += 2 * Math.PI;
        }
        
        const radius = 30;
        
        // Draw angle arc
        this.ctx.beginPath();
        this.ctx.arc(point.x, point.y, radius, startAngle, endAngle, angleDiff < 0);
        this.ctx.strokeStyle = '#667eea';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        // Draw angle value
        const midAngle = startAngle + angleDiff / 2;
        const textRadius = radius + 15;
        const textX = point.x + Math.cos(midAngle) * textRadius;
        const textY = point.y + Math.sin(midAngle) * textRadius;
        
        this.ctx.fillStyle = '#667eea';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.fillText(angle.degrees.toFixed(1) + '°', textX, textY);
        
        // Reset styles
        this.ctx.strokeStyle = '#2d3748';
        this.ctx.lineWidth = 2;
    }
    
    displayAnglesInfo() {
        const anglesDisplay = document.getElementById('anglesDisplay');
        anglesDisplay.innerHTML = '';
        
        this.angles.forEach(angle => {
            const angleItem = document.createElement('div');
            angleItem.className = 'angle-item';
            angleItem.innerHTML = `
                <div>Angle ${angle.label}</div>
                <div>${angle.degrees.toFixed(1)}°</div>
            `;
            anglesDisplay.appendChild(angleItem);
        });
        
    }
}

// Initialize the calculator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TriangleCalculator();
});
