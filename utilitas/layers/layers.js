var wms_layers = [];


        var lyr_CITRAGOOGLE_0 = new ol.layer.Tile({
            'title': 'CITRA GOOGLE',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var lyr_DENAH_1 = new ol.layer.Image({
                            opacity: 1,
                            title: "DENAH",
                            
                            
                            source: new ol.source.ImageStatic({
                               url: "./layers/DENAH_1.png",
    attributions: ' ',
                                projection: 'EPSG:3857',
                                alwaysInRange: true,
                                imageExtent: [11878399.558097, -702009.586307, 11878415.194120, -701995.433129]
                            })
                        });
var format_Listrik_2 = new ol.format.GeoJSON();
var features_Listrik_2 = format_Listrik_2.readFeatures(json_Listrik_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Listrik_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Listrik_2.addFeatures(features_Listrik_2);
var lyr_Listrik_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Listrik_2, 
                style: style_Listrik_2,
                popuplayertitle: "Listrik",
                interactive: true,
    title: 'Listrik<br />\
    <img src="styles/legend/Listrik_2_0.png" /> ITEM LISTRIK<br />\
    <img src="styles/legend/Listrik_2_1.png" /> KABEL LAMPU<br />\
    <img src="styles/legend/Listrik_2_2.png" /> MCB<br />\
    <img src="styles/legend/Listrik_2_3.png" /> SAKLAR LAMPU<br />\
    <img src="styles/legend/Listrik_2_4.png" /> STOP KONTAK<br />\
    <img src="styles/legend/Listrik_2_5.png" /> SOKET DATA<br />\
    <img src="styles/legend/Listrik_2_6.png" /> SOKET ANTENA<br />'
        });
var format_PipaAirkotor_3 = new ol.format.GeoJSON();
var features_PipaAirkotor_3 = format_PipaAirkotor_3.readFeatures(json_PipaAirkotor_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PipaAirkotor_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PipaAirkotor_3.addFeatures(features_PipaAirkotor_3);
var lyr_PipaAirkotor_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PipaAirkotor_3, 
                style: style_PipaAirkotor_3,
                popuplayertitle: "Pipa Air kotor",
                interactive: true,
    title: 'Pipa Air kotor<br />\
    <img src="styles/legend/PipaAirkotor_3_0.png" /> SEPTIK TANK<br />\
    <img src="styles/legend/PipaAirkotor_3_1.png" /> PIPA AIR BEKAS<br />\
    <img src="styles/legend/PipaAirkotor_3_2.png" /> PIPA AIR HUJAN<br />\
    <img src="styles/legend/PipaAirkotor_3_3.png" /> PIPA AIR KOTOR<br />\
    <img src="styles/legend/PipaAirkotor_3_4.png" /> RESAPAN<br />\
    <img src="styles/legend/PipaAirkotor_3_5.png" /> Arah Aliran<br />'
        });
var format_PipaAirbersih_4 = new ol.format.GeoJSON();
var features_PipaAirbersih_4 = format_PipaAirbersih_4.readFeatures(json_PipaAirbersih_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PipaAirbersih_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PipaAirbersih_4.addFeatures(features_PipaAirbersih_4);
var lyr_PipaAirbersih_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PipaAirbersih_4, 
                style: style_PipaAirbersih_4,
                popuplayertitle: "Pipa Air bersih",
                interactive: true,
                title: '<img src="styles/legend/PipaAirbersih_4.png" /> Pipa Air bersih'
            });
var lyr_DENAH_5 = new ol.layer.Image({
                            opacity: 1,
                            title: "DENAH",
                            
                            
                            source: new ol.source.ImageStatic({
                               url: "./layers/DENAH_5.png",
    attributions: ' ',
                                projection: 'EPSG:3857',
                                alwaysInRange: true,
                                imageExtent: [11878399.694814, -702009.542948, 11878415.214363, -701995.448038]
                            })
                        });
var format_Listrik_6 = new ol.format.GeoJSON();
var features_Listrik_6 = format_Listrik_6.readFeatures(json_Listrik_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Listrik_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Listrik_6.addFeatures(features_Listrik_6);
var lyr_Listrik_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Listrik_6, 
                style: style_Listrik_6,
                popuplayertitle: "Listrik",
                interactive: true,
    title: 'Listrik<br />\
    <img src="styles/legend/Listrik_6_0.png" /> ITEM LISTRIK<br />\
    <img src="styles/legend/Listrik_6_1.png" /> KABEL LAMPU<br />\
    <img src="styles/legend/Listrik_6_2.png" /> MCB<br />\
    <img src="styles/legend/Listrik_6_3.png" /> SAKLAR LAMPU<br />\
    <img src="styles/legend/Listrik_6_4.png" /> STOP KONTAK<br />\
    <img src="styles/legend/Listrik_6_5.png" /> SOKET DATA<br />\
    <img src="styles/legend/Listrik_6_6.png" /> SOKET ANTENA<br />'
        });
var format_PipaAirbersih_7 = new ol.format.GeoJSON();
var features_PipaAirbersih_7 = format_PipaAirbersih_7.readFeatures(json_PipaAirbersih_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PipaAirbersih_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PipaAirbersih_7.addFeatures(features_PipaAirbersih_7);
var lyr_PipaAirbersih_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PipaAirbersih_7, 
                style: style_PipaAirbersih_7,
                popuplayertitle: "Pipa Air bersih",
                interactive: true,
                title: '<img src="styles/legend/PipaAirbersih_7.png" /> Pipa Air bersih'
            });
var format_PipaAirkotor_8 = new ol.format.GeoJSON();
var features_PipaAirkotor_8 = format_PipaAirkotor_8.readFeatures(json_PipaAirkotor_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PipaAirkotor_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PipaAirkotor_8.addFeatures(features_PipaAirkotor_8);
var lyr_PipaAirkotor_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PipaAirkotor_8, 
                style: style_PipaAirkotor_8,
                popuplayertitle: "Pipa Air kotor",
                interactive: true,
    title: 'Pipa Air kotor<br />\
    <img src="styles/legend/PipaAirkotor_8_0.png" /> SEPTIK TANK<br />\
    <img src="styles/legend/PipaAirkotor_8_1.png" /> PIPA AIR BEKAS<br />\
    <img src="styles/legend/PipaAirkotor_8_2.png" /> PIPA AIR HUJAN<br />\
    <img src="styles/legend/PipaAirkotor_8_3.png" /> PIPA AIR KOTOR<br />\
    <img src="styles/legend/PipaAirkotor_8_4.png" /> RESAPAN<br />\
    <img src="styles/legend/PipaAirkotor_8_5.png" /> Arah Aliran<br />'
        });
var lyr_DENAH_9 = new ol.layer.Image({
                            opacity: 1,
                            title: "DENAH",
                            
                            
                            source: new ol.source.ImageStatic({
                               url: "./layers/DENAH_9.png",
    attributions: ' ',
                                projection: 'EPSG:3857',
                                alwaysInRange: true,
                                imageExtent: [11878399.744289, -702009.582291, 11878415.234592, -701995.467640]
                            })
                        });
var format_Listrik_10 = new ol.format.GeoJSON();
var features_Listrik_10 = format_Listrik_10.readFeatures(json_Listrik_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Listrik_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Listrik_10.addFeatures(features_Listrik_10);
var lyr_Listrik_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Listrik_10, 
                style: style_Listrik_10,
                popuplayertitle: "Listrik",
                interactive: true,
    title: 'Listrik<br />\
    <img src="styles/legend/Listrik_10_0.png" /> ITEM LISTRIK<br />\
    <img src="styles/legend/Listrik_10_1.png" /> KABEL LAMPU<br />\
    <img src="styles/legend/Listrik_10_2.png" /> MCB<br />\
    <img src="styles/legend/Listrik_10_3.png" /> SAKLAR LAMPU<br />'
        });
var format_PipaAirbersih_11 = new ol.format.GeoJSON();
var features_PipaAirbersih_11 = format_PipaAirbersih_11.readFeatures(json_PipaAirbersih_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PipaAirbersih_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PipaAirbersih_11.addFeatures(features_PipaAirbersih_11);
var lyr_PipaAirbersih_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PipaAirbersih_11, 
                style: style_PipaAirbersih_11,
                popuplayertitle: "Pipa Air bersih",
                interactive: true,
                title: '<img src="styles/legend/PipaAirbersih_11.png" /> Pipa Air bersih'
            });
var format_PipaAirkotor_12 = new ol.format.GeoJSON();
var features_PipaAirkotor_12 = format_PipaAirkotor_12.readFeatures(json_PipaAirkotor_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PipaAirkotor_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PipaAirkotor_12.addFeatures(features_PipaAirkotor_12);
var lyr_PipaAirkotor_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PipaAirkotor_12, 
                style: style_PipaAirkotor_12,
                popuplayertitle: "Pipa Air kotor",
                interactive: true,
    title: 'Pipa Air kotor<br />\
    <img src="styles/legend/PipaAirkotor_12_0.png" /> SEPTIK TANK<br />\
    <img src="styles/legend/PipaAirkotor_12_1.png" /> PIPA AIR BEKAS<br />\
    <img src="styles/legend/PipaAirkotor_12_2.png" /> PIPA AIR HUJAN<br />\
    <img src="styles/legend/PipaAirkotor_12_3.png" /> PIPA AIR KOTOR<br />\
    <img src="styles/legend/PipaAirkotor_12_4.png" /> RESAPAN<br />\
    <img src="styles/legend/PipaAirkotor_12_5.png" /> Arah Aliran<br />'
        });
var group_LANTAI3 = new ol.layer.Group({
                                layers: [lyr_DENAH_9,lyr_Listrik_10,lyr_PipaAirbersih_11,lyr_PipaAirkotor_12,],
                                fold: "open",
                                title: "LANTAI 3"});
var group_LANTAI2 = new ol.layer.Group({
                                layers: [lyr_DENAH_5,lyr_Listrik_6,lyr_PipaAirbersih_7,lyr_PipaAirkotor_8,],
                                fold: "open",
                                title: "LANTAI 2"});
var group_LANTAI1 = new ol.layer.Group({
                                layers: [lyr_DENAH_1,lyr_Listrik_2,lyr_PipaAirkotor_3,lyr_PipaAirbersih_4,],
                                fold: "open",
                                title: "LANTAI 1"});

lyr_CITRAGOOGLE_0.setVisible(true);lyr_DENAH_1.setVisible(true);lyr_Listrik_2.setVisible(true);lyr_PipaAirkotor_3.setVisible(true);lyr_PipaAirbersih_4.setVisible(true);lyr_DENAH_5.setVisible(false);lyr_Listrik_6.setVisible(false);lyr_PipaAirbersih_7.setVisible(false);lyr_PipaAirkotor_8.setVisible(false);lyr_DENAH_9.setVisible(false);lyr_Listrik_10.setVisible(false);lyr_PipaAirbersih_11.setVisible(false);lyr_PipaAirkotor_12.setVisible(false);
var layersList = [lyr_CITRAGOOGLE_0,group_LANTAI1,group_LANTAI2,group_LANTAI3];
lyr_Listrik_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'F__U_JUDUL': 'F__U_JUDUL', 'Shape_Leng': 'Shape_Leng', });
lyr_PipaAirkotor_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'F__U_JUDUL': 'F__U_JUDUL', 'Shape_Leng': 'Shape_Leng', });
lyr_PipaAirbersih_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'F__U_JUDUL': 'F__U_JUDUL', 'Shape_Leng': 'Shape_Leng', });
lyr_Listrik_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'F__U_JUDUL': 'F__U_JUDUL', 'Shape_Leng': 'Shape_Leng', });
lyr_PipaAirbersih_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'F__U_JUDUL': 'F__U_JUDUL', 'Shape_Leng': 'Shape_Leng', });
lyr_PipaAirkotor_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'F__U_JUDUL': 'F__U_JUDUL', 'Shape_Leng': 'Shape_Leng', });
lyr_Listrik_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'F__U_JUDUL': 'F__U_JUDUL', 'Shape_Leng': 'Shape_Leng', });
lyr_PipaAirbersih_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'F__U_JUDUL': 'F__U_JUDUL', 'Shape_Leng': 'Shape_Leng', });
lyr_PipaAirkotor_12.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID_1', 'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'F__U_JUDUL': 'F__U_JUDUL', 'Shape_Leng': 'Shape_Leng', });
lyr_Listrik_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'F__U_JUDUL': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_PipaAirkotor_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'F__U_JUDUL': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_PipaAirbersih_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'F__U_JUDUL': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_Listrik_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'F__U_JUDUL': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_PipaAirbersih_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'F__U_JUDUL': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_PipaAirkotor_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'F__U_JUDUL': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_Listrik_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'F__U_JUDUL': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_PipaAirbersih_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'F__U_JUDUL': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_PipaAirkotor_12.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'F__U_JUDUL': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_Listrik_2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - always visible', 'F__U_JUDUL': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', });
lyr_PipaAirkotor_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - always visible', 'F__U_JUDUL': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', });
lyr_PipaAirbersih_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'OBJECTID_1': 'header label - always visible', 'LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - always visible', 'F__U_JUDUL': 'inline label - always visible', 'Shape_Leng': 'no label', });
lyr_Listrik_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - always visible', 'F__U_JUDUL': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', });
lyr_PipaAirbersih_7.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - always visible', 'F__U_JUDUL': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', });
lyr_PipaAirkotor_8.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'OBJECTID_1': 'no label', 'LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - always visible', 'F__U_JUDUL': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', });
lyr_Listrik_10.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - visible with data', 'F__U_JUDUL': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', });
lyr_PipaAirbersih_11.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - always visible', 'F__U_JUDUL': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', });
lyr_PipaAirkotor_12.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'GM_TYPE': 'inline label - always visible', 'F__U_JUDUL': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', });
lyr_PipaAirkotor_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});