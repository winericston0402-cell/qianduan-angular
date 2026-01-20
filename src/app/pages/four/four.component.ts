import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientService } from '../../@services/http-client.service';
@Component({
  selector: 'app-four',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './four.component.html',
  styleUrl: './four.component.scss'
})
export class FourComponent {
  cityList : any[]=[];
  currentCity: string = '';

  weatherEl : any[]=[];
  weatherclick: string = '';

  showResult: boolean = false;
  resultData: string = '';

  timeDataList: any[] = [];

  constructor(private http:HttpClientService){}

  ngOnInit(): void {
    this.http.getApi('https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-9CC08DAD-FD13-4AE0-8937-306D251CE6C0')
    .subscribe((res:any)=>{ console.log(res);

    this.cityList = res.records.Locations[0].Location;
    //避免資料還沒回來就報錯
    if (this.cityList.length > 0) {
           this.weatherEl = res.records.Locations[0].Location[0].WeatherElement;}
    });
  }

  clickCity(name: string) {
    this.currentCity = name;
    console.log('目前選擇的地區是：', this.currentCity);
    //換地區時先隱藏結果
    this.showResult = false;
  }
  clickW(name: string) {
    this.weatherclick = name;
    console.log('目前選擇的地區是：', this.weatherclick);
    //換地區時先隱藏結果
    this.showResult = false;
  }


  search() {
  // 檢查是否都有選擇
  if (!this.currentCity || !this.weatherclick) {
    alert('請選擇地區和氣象項目！');
    return;
  }

  // 找到選中的城市資料
  const selectedCity = this.cityList.find(city => city.LocationName === this.currentCity);

  if (!selectedCity) {
    alert('找不到該城市資料');
    return;
  }

  // 找到選中的氣象項目
  const selectedWeather = selectedCity.WeatherElement.find(
    (el: any) => el.ElementName === this.weatherclick
  );

  if (!selectedWeather) {
    alert('找不到該氣象項目資料');
    return;
  }

  // 改成取得所有時間資料，而不是只取第一筆
  this.timeDataList = selectedWeather.Time;

    // 取得第一筆資料作為摘要顯示
    const firstData = this.timeDataList[0];

    if (this.timeDataList.length > 0) {
      this.resultData = this.getValue(this.timeDataList[0]);
    } else {
      this.resultData = '無資料';
    }

    this.showResult = true;

    console.log('查詢結果:', {
      城市: this.currentCity,
      項目: this.weatherclick,
      時間資料筆數: this.timeDataList.length,
      所有資料: this.timeDataList
    });
  }

  // 格式化時間顯示
formatDateTime(timeData: any): string {
  try {
    // 先檢查 timeData 是否存在
    if (!timeData) {
      console.error('formatDateTime: timeData 是 null 或 undefined');
      return '資料錯誤';
    }

    console.log('formatDateTime 收到的資料:', timeData);

    let dateTimeStr = '';

    // 優先使用 DataTime，其次 StartTime
    if (timeData.DataTime) {
      dateTimeStr = timeData.DataTime;
      console.log('使用 DataTime:', dateTimeStr);
    } else if (timeData.StartTime) {
      dateTimeStr = timeData.StartTime;
      console.log('使用 StartTime:', dateTimeStr);
    } else {
      console.warn('找不到時間資料，timeData 的 keys:', Object.keys(timeData));
    }

    const date = new Date(dateTimeStr);

    // 檢查日期是否有效
    if (isNaN(date.getTime())) {
      console.warn('時間格式無效:', dateTimeStr);
    }

    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hours = date.getHours();

    // 如果有 EndTime，顯示時間區間
    if (timeData.EndTime) {
      const endDate = new Date(timeData.EndTime);
      if (!isNaN(endDate.getTime())) {
        const endHours = endDate.getHours();
        const endDay = endDate.getDate();

        // 如果跨日，顯示結束日期
        if (day !== endDay) {
          return `${month}/${day} ${hours}:00 - ${month}/${endDay} ${endHours}:00`;
        }
        return `${month}/${day} ${hours}:00-${endHours}:00`;
      }
    }

    return `${month}/${day} ${hours}:00`;
  } catch (error) {
    console.error('formatDateTime 錯誤:', error, timeData);
    return '時間解析失敗';
  }
}

// 取得數值
getValue(timeData: any): string {
  try {
    // 先檢查 timeData 是否存在
    if (!timeData) {
      return '資料錯誤';
    }

    if (timeData.ElementValue && timeData.ElementValue.length > 0) {
      const element = timeData.ElementValue[0];

      // 檢查 element 是否存在
      if (!element) {
        return '無資料';
      }

      // 天氣預報綜合描述
      if (element.WeatherDescription) {
        return element.WeatherDescription;
      }

      // 風向
      if (element.WindDirection) {
        return element.WindDirection;
      }

      // 露點溫度
      if (element.DewPoint) {
        return element.DewPoint + '°C';
      }

      // 舒適度指數
      if (element.ComfortIndex && element.ComfortIndexDescription) {
        return `${element.ComfortIndexDescription} (指數: ${element.ComfortIndex})`;
      }
      if (element.ComfortIndex) {
        return `指數: ${element.ComfortIndex}`;
      }
      if (element.ComfortIndexDescription) {
        return element.ComfortIndexDescription;
      }

      // 溫度
      if (element.Temperature !== undefined && element.Temperature !== null) {
        return element.Temperature + '°C';
      }

      // 體感溫度
      if (element.ApparentTemperature) {
        return element.ApparentTemperature + '°C';
      }

      // 降雨機率
      if (element.ProbabilityOfPrecipitation !== undefined && element.ProbabilityOfPrecipitation !== null) {
        return element.ProbabilityOfPrecipitation + '%';
      }

      // 相對濕度
      if (element.RelativeHumidity) {
        return element.RelativeHumidity + '%';
      }

      // 風速
      if (element.WindSpeed) {
        return element.WindSpeed + ' m/s';
      }

      // 天氣
      if (element.Weather) {
        return element.Weather;
      }

      // 通用 Value
      if (element.Value !== undefined && element.Value !== null) {
        return element.Value;
      }

      console.log('未知的資料格式:', element);
      return '資料格式未知';
    } else if (timeData.Parameter) {
      return timeData.Parameter.ParameterName || timeData.Parameter.ParameterValue || '無參數資料';
    }
    return '無資料';
  } catch (error) {
    console.error('getValue 錯誤:', error, timeData);
    return '資料解析失敗';
  }
}
}
