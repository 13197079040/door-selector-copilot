// 门类型数据库（基于你的
Excel
完整数据）
const
doorDatabase = [
    {
        id: 1,
        name: "K400E/S400-E",
        displayName: "K400E/S400-E 标准门",
        std: ["Z2", "Z3"],
        method: ["C2"],
        minWidth: 700,
        maxWidth: 1000,
        minHeight: 2000,
        maxHeight: 2200,
        maxLoad: 1150,
        maxSpeed: 2.5,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Local", "Import"],
        motorProtection: ["IP54"],
        lightCurtain: ["Local 2D", "Import 2D"],
        carDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        landingDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        floorHeightRule: "+395",
        description: "标准中分门，适用于载重1150kg以下，速度2.5m/s以内的电梯"
    },
    {
        id: 2,
        name: "K400E/S400-E (防火)",
        displayName: "K400E/S400-E 防火门",
        std: ["Z2", "Z3"],
        method: ["C2"],
        minWidth: 700,
        maxWidth: 1000,
        minHeight: 2000,
        maxHeight: 2200,
        maxLoad: 1150,
        maxSpeed: 2.5,
        fireDoor: "YES",
        fireStandard: "GB/T 27903",
        fireGrade: "E120",
        motorOrigin: ["Local", "Import"],
        motorProtection: ["IP54"],
        lightCurtain: ["Local 2D", "Import 2D"],
        carDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        landingDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        floorHeightRule: "+395",
        description: "国标E120防火门，适用于需要防火要求的场合"
    },
    {
        id: 3,
        name: "K400E/S400-E (Z4)",
        displayName: "K400E/S400-E Z4标准门",
        std: ["Z4"],
        method: ["C2"],
        minWidth: 700,
        maxWidth: 1000,
        minHeight: 2000,
        maxHeight: 2200,
        maxLoad: 1150,
        maxSpeed: 2.5,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Local", "Import"],
        motorProtection: ["IP54"],
        lightCurtain: ["Local 2D", "Import 2D"],
        carDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        landingDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        floorHeightRule: "+395",
        description: "Z4执行标准门"
    },
    {
        id: 4,
        name: "K400MD/S400-MD",
        displayName: "K400MD/S400-MD 中分双折门",
        std: ["Z2", "Z3", "Z4"],
        method: ["L2", "R2"],
        minWidth: 700,
        maxWidth: 1400,
        minHeight: 2000,
        maxHeight: 2600,
        maxLoad: 1150,
        maxSpeed: 3,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Local", "Import"],
        motorProtection: ["IP54"],
        lightCurtain: ["Local 2D", "Import 2D"],
        carDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        landingDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢 / 复合不锈钢",
        floorHeightRule: "+463",
        description: "中分双折门，适用于宽度1400mm以内的电梯"
    },
    {
        id: 5,
        name: "K400MD/S400-MD (大载重)",
        displayName: "K400MD/S400-MD 大载重门",
        std: ["Z2", "Z3"],
        method: ["C2"],
        minWidth: 1100,
        maxWidth: 1400,
        minHeight: 2000,
        maxHeight: 2600,
        maxLoad: 2000,
        maxSpeed: 2.5,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Local", "Import"],
        motorProtection: ["IP54"],
        lightCurtain: ["Local 2D", "Import 2D", "Local 3D", "Import 3D"],
        carDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        landingDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        floorHeightRule: "+440",
        description: "大载重门，最大载重2000kg"
    },
    {
        id: 6,
        name: "K300/S200",
        displayName: "K300/S200 经济型门",
        std: ["Z2"],
        method: ["C2"],
        minWidth: 700,
        maxWidth: 1200,
        minHeight: 2000,
        maxHeight: 2400,
        maxLoad: 2000,
        maxSpeed: 3,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Local"],
        motorProtection: ["IP44"],
        lightCurtain: ["Local 2D", "Import 2D", "Local 3D", "Import 3D"],
        carDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        landingDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        floorHeightRule: "+480",
        description: "经济型门，适合载重2000kg以内的普通电梯"
    },
    {
        id: 7,
        name: "K8/S8",
        displayName: "K8/S8 高速门",
        std: ["Z2", "Z3"],
        method: ["L2", "R2"],
        minWidth: 700,
        maxWidth: 1400,
        minHeight: 2000,
        maxHeight: 2500,
        maxLoad: 1600,
        maxSpeed: 2.5,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Local", "Import"],
        motorProtection: ["IP54"],
        lightCurtain: ["Local 2D", "Import 2D"],
        carDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        landingDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        floorHeightRule: "+558",
        description: "高速门，适用于速度2.5m/s的电梯"
    },
    {
        id: 8,
        name: "K5/S8",
        displayName: "K5/S8 超高门",
        std: ["Z2", "Z3"],
        method: ["C2"],
        minWidth: 900,
        maxWidth: 1400,
        minHeight: 2000,
        maxHeight: 2800,
        maxLoad: 1600,
        maxSpeed: 8,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Local", "Import"],
        motorProtection: ["IP54"],
        lightCurtain: ["Local 2D", "Import 2D"],
        carDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        landingDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        floorHeightRule: "+610",
        description: "超高门，最大高度2800mm"
    },
    {
        id: 9,
        name: "Fermator Door",
        displayName: "Fermator 进口门",
        std: ["Z2", "Z3", "Z4"],
        method: ["C2"],
        minWidth: 700,
        maxWidth: 1400,
        minHeight: 2000,
        maxHeight: 3000,
        maxLoad: 800,
        maxSpeed: 6,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Import"],
        motorProtection: ["IP54"],
        lightCurtain: ["Local 2D", "Import 2D", "Import 3D"],
        carDecoration: "直折发纹不锈钢 / 直折镜面不锈钢 / 特殊蚀刻",
        landingDecoration: "直折发纹不锈钢 / 直折镜面不锈钢 / 特殊蚀刻",
        floorHeightRule: "+350",
        description: "Fermator进口品牌，高品质门"
    },
    {
        id: 10,
        name: "Wittur Door",
        displayName: "Wittur 进口门",
        std: ["Z2", "Z3"],
        method: ["C2", "L2", "R2"],
        minWidth: 700,
        maxWidth: 1400,
        minHeight: 2000,
        maxHeight: 2400,
        maxLoad: 2000,
        maxSpeed: 6,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Local", "Import"],
        motorProtection: ["IP54"],
        lightCurtain: ["Local 2D", "Local 3D", "Import 2D", "Import 3D"],
        carDecoration: "喷涂RAL系列 / 包覆FS_NO4 / 包覆SUS304",
        landingDecoration: "喷涂RAL系列 / 包覆FS_NO4 / 包覆SUS304",
        floorHeightRule: "+500",
        description: "Wittur进口品牌，载重可达2000kg"
    },
    {
        id: 11,
        name: "Eshine Door",
        displayName: "Eshine 经济门",
        std: ["Z2", "Z3", "Z4"],
        method: ["C2", "L2", "R2"],
        minWidth: 600,
        maxWidth: 1300,
        minHeight: 2000,
        maxHeight: 2400,
        maxLoad: 2000,
        maxSpeed: 3,
        fireDoor: "NO",
        fireStandard: "",
        fireGrade: "",
        motorOrigin: ["Local"],
        motorProtection: ["IP44", "IP20"],
        lightCurtain: ["Local 2D", "Import 2D", "Local 3D", "Import 3D"],
        carDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        landingDecoration: "钢板喷涂 / 包覆发纹不锈钢 / 包覆镜面不锈钢",
        floorHeightRule: "+480",
        description: "Eshine经济型门，性价比高"
    }
];

// 自然语言解析函数
function
parseNaturalLanguage(text)
{
    const
lowerText = text.toLowerCase();
const
params = {};

// 执行标准
if (lowerText.includes('z2'))
params.std = 'Z2';
else if (lowerText.includes('z3')) params.std = 'Z3';
else if (lowerText.includes('z4')) params.std = 'Z4';

// 开门方式
if (lowerText.includes('c2') | | lowerText.includes('中分')) params.method = 'C2';
else if (lowerText.includes('l2') | | lowerText.includes('左开')) params.method = 'L2';
else if (lowerText.includes('r2') | | lowerText.includes('右开')) params.method = 'R2';
else if (lowerText.includes('c4') | | lowerText.includes('四扇')) params.method = 'C4';

// 宽度
const widthMatch = text.match( / 宽[度]?\s * (\d+) / );
if (widthMatch) params.width = parseInt(widthMatch[1]);

// 高度
const heightMatch = text.match( / 高[度]?\s * (\d+) / );
if (heightMatch) params.height = parseInt(heightMatch[1]);

// 载重
const loadMatch = text.match( / (\d+)\s * (公斤 | kg | 千克) / );
if (loadMatch) params.load = parseInt(loadMatch[1]);

// 速度
const speedMatch = text.match( / (\d+(?:\.\d +)?)\s * (米\ / 秒 | m\ / s) /);
if (speedMatch) params.speed = parseFloat(speedMatch[1]);

// 防火门
if (lowerText.includes('防火')) {
params.fire_door = 'YES';
if (lowerText.includes('国标') | | lowerText.includes('gb/t')) params.fire_standard = 'GB/T 27903';
if (lowerText.includes('欧标') | | lowerText.includes('en81')) params.fire_standard = 'EN81-58';
if (lowerText.includes('e120')) params.fire_grade = 'E120';
} else if (lowerText.includes('不需要防火') | | lowerText.includes('普通门')) {
params.fire_door = 'NO';
}

// 电机
if (lowerText.includes('进口') | | lowerText.includes('import')) params.motor_origin = 'Import';
else if (lowerText.includes('国产') | | lowerText.includes('local')) params.motor_origin = 'Local';

return params;
}

// 门筛选函数
function
selectDoors(params)
{
return doorDatabase.filter(door= > {
if (params.std & & !door.std.includes(params.std)) return false;
if (params.method & & !door.method.includes(params.method)) return false;
if (params.width & & (params.width < door.minWidth | | params.width > door.maxWidth)) return false;
if (params.height & & (params.height < door.minHeight | | params.height > door.maxHeight)) return false;
if (params.load & & door.maxLoad < params.load) return false;
if (params.speed & & door.maxSpeed < params.speed) return false;
if (params.fire_door & & door.fireDoor !== params.fire_door) return false;
if (params.fire_standard & & door.fireStandard !== params.fire_standard) return false;
if (params.fire_grade & & door.fireGrade !== params.fire_grade) return false;
if (params.motor_origin & & !door.motorOrigin.includes(params.motor_origin)) return false;
return true;
});
}

// 格式化结果为可读文本
function
formatResults(results, params)
{
if (results.length === 0)
{
return `抱歉，没有找到符合以下条件的门类型：
- 执行标准：${params.std | | '不限'}
- 开门方式：${params.method | | '不限'}
- 开门宽度：${params.width | | '不限'}
mm
- 开门高度：${params.height | | '不限'}
mm
- 额定载重：${params.load | | '不限'}
kg
- 额定速度：${params.speed | | '不限'}
m / s
- 防火门：${params.fire_door == = 'YES' ? '需要': (params.fire_door === 'NO' ? '不需要': '不限')}

建议：放宽条件后重试，或联系工厂定制。`;
}

let
resultText = `✅ 找到 ${results.length}
个符合条件的门类型：\n\n
`;

results.forEach((door, index) = > {
    resultText += ` **${index + 1}. ${door.displayName} **\n
`;
resultText += `- 执行标准：${door.std.join('/')}\n
`;
resultText += `- 开门方式：${door.method.join('/')}\n
`;
resultText += `- 尺寸范围：${door.minWidth}
~${door.maxWidth}
mm × ${door.minHeight}
~${door.maxHeight}
mm\n
`;
resultText += `- 最大载重：${door.maxLoad}
kg\n
`;
resultText += `- 最大速度：${door.maxSpeed}
m / s\n
`;
resultText += `- 防火门：${door.fireDoor == = 'YES' ? '是': '否'}${door.fireGrade ? ` (${door.fireGrade})`: ''}\n
`;
resultText += `- 电机产地：${door.motorOrigin.join('/')}\n
`;
resultText += `- 厅门装饰：${door.landingDecoration}\n
`;
resultText += `- 最小层高要求：${door.floorHeightRule}\n
`;
resultText += `- 说明：${door.description}\n\n
`;
});

return resultText;
}

// Netlify
函数入口
exports.handler = async (event) = > {
// CORS
头
const
headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json'
};

// 处理预检请求
if (event.httpMethod === 'OPTIONS') {
return {statusCode: 204, headers, body: ''};
}

try {
let params = {};

// 解析请求参数
if (event.httpMethod == = 'POST') {
const body = JSON.parse(event.body | | '{}');
params = body;

// 如果有自然语言文本，先解析
if (body.text) {
params = {...params, ...parseNaturalLanguage(body.text)};
}
} else if (event.httpMethod == = 'GET') {
params = event.queryStringParameters | | {};
}

// 筛选门类型
const results = selectDoors(params);

// 生成格式化文本（用于 Copilot 显示）
const formattedText = formatResults(results, params);

// 返回结果
return {
    statusCode: 200,
    headers,
body: JSON.stringify({
    success: true,
    count: results.length,
    results: results.map(r= > ({
        name: r.displayName,
        standard: r.std.join('/'),
        method: r.method.join('/'),
        widthRange: `${r.minWidth}~${r.maxWidth}mm`,
    heightRange: `${r.minHeight}~${r.maxHeight}mm`,
    maxLoad: `${r.maxLoad}kg`,
    maxSpeed: `${r.maxSpeed}m / s`,
    fireDoor: r.fireDoor == = 'YES' ? '是': '否',
    fireGrade: r.fireGrade,
    motorOrigin: r.motorOrigin.join('/'),
    landingDecoration: r.landingDecoration,
    floorHeightRule: r.floorHeightRule,
    description: r.description
})),
formattedText: formattedText
})
};

} catch(error)
{
return {
    statusCode: 500,
    headers,
body: JSON.stringify({
    success: false,
    error: error.message,
    formattedText: `抱歉，系统出错了：${error.message}
`
})
};
}
};